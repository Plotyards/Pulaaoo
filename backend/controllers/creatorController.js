import mongoose from 'mongoose';
import { Creator } from '../models/Creator.js';
import { memoryStore } from '../store/memoryStore.js';
import { isMongoConnected } from '../config/db.js';
import { sendOtpEmail, getTeamNotificationEmails } from '../services/emailService.js';

const otpStore = new Map();

const resolveRoleFromEmailOrInput = (email) => {
  const norm = email.toLowerCase().trim();
  const { adminEmail } = getTeamNotificationEmails();

  // Check staff accounts created by Super Admin (or Super Admin itself)
  const staffMatch = (memoryStore.staffAccounts || []).find(
    (s) => s.email.toLowerCase() === norm
  );
  if (staffMatch) {
    if (staffMatch.isActive === false) {
      return { roleType: 'disabled', adminRole: null, staffAccount: staffMatch };
    }
    return { roleType: 'admin', adminRole: staffMatch.role, staffAccount: staffMatch };
  }

  if (norm === adminEmail.toLowerCase() || norm === 'admin@pulaaoo.in') {
    return { roleType: 'admin', adminRole: 'Super Admin' };
  }
  return { roleType: 'creator', adminRole: null };
};

const findExistingCreatorByEmail = async (cleanEmail) => {
  if (isMongoConnected()) {
    try {
      const existing = await Creator.findOne({ email: cleanEmail }).lean();
      if (existing) return existing;
    } catch (err) {
      console.warn('Mongo findExistingCreatorByEmail fallback:', err.message);
    }
  }
  return memoryStore.creators.find((c) => c.email.toLowerCase() === cleanEmail) || null;
};

export const sendGmailOtp = async (req, res) => {
  try {
    const { email, name, role, mode } = req.body;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Please enter a valid Gmail address' });
    }

    const cleanEmail = email.toLowerCase().trim();
    const { roleType, adminRole, staffAccount } = resolveRoleFromEmailOrInput(cleanEmail, role);
    if (roleType === 'disabled') {
      return res.status(403).json({
        success: false,
        message: 'This staff account has been disabled by Super Admin.'
      });
    }

    if (roleType === 'creator') {
      const existingCreator = await findExistingCreatorByEmail(cleanEmail);
      if (mode === 'login' && !existingCreator) {
        return res.status(404).json({
          success: false,
          code: 'ACCOUNT_NOT_FOUND',
          message: 'No account found for this email. Please register first.'
        });
      }
      if (mode === 'register' && existingCreator) {
        return res.status(409).json({
          success: false,
          code: 'ACCOUNT_EXISTS',
          message: 'Account already exists! Please sign in instead.'
        });
      }
    }
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const displayName = (staffAccount?.name || name || cleanEmail.split('@')[0]).trim();
    const roleLabel = adminRole || 'Creator';

    otpStore.set(cleanEmail, {
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000,
      role: roleLabel
    });

    const mailResult = await sendOtpEmail({
      to: cleanEmail,
      otp,
      name: displayName,
      role: roleLabel
    });

    if (!mailResult.sentViaSmtp && process.env.NODE_ENV === 'production') {
      otpStore.delete(cleanEmail);
      return res.status(503).json({
        success: false,
        message: 'Email OTP delivery is not configured on the server. Set GMAIL_USER and GMAIL_APP_PASSWORD in backend/.env.'
      });
    }

    return res.json({
      success: true,
      message: mailResult.sentViaSmtp
        ? `6-digit OTP sent to ${cleanEmail}! Check your Gmail inbox.`
        : `6-digit OTP generated for ${cleanEmail} (SMTP not configured in .env yet — using dev OTP preview).`,
      sentViaSmtp: mailResult.sentViaSmtp,
      devOtp: mailResult.sentViaSmtp || process.env.NODE_ENV === 'production' ? undefined : otp
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const verifyGmailOtp = async (req, res) => {
  try {
    const { email, otp, name, phone, city, category, handle, channelUrl, goals, role, mode } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ success: false, message: 'Email and 6-digit OTP are required' });
    }

    const cleanEmail = email.toLowerCase().trim();
    const record = otpStore.get(cleanEmail);

    if (!record) {
      return res.status(400).json({ success: false, message: 'No OTP requested for this email. Please send OTP first.' });
    }
    if (Date.now() > record.expiresAt) {
      otpStore.delete(cleanEmail);
      return res.status(400).json({ success: false, message: 'OTP expired. Please request a new 6-digit OTP.' });
    }
    if (String(otp).trim() !== record.otp) {
      return res.status(400).json({ success: false, message: 'Invalid 6-digit OTP. Please try again.' });
    }

    otpStore.delete(cleanEmail);

    const { roleType, adminRole, staffAccount } = resolveRoleFromEmailOrInput(cleanEmail, role || record.role);
    if (roleType === 'disabled') {
      return res.status(403).json({
        success: false,
        message: 'This staff account has been disabled by Super Admin.'
      });
    }
    const resolvedName = (staffAccount?.name || name || cleanEmail.split('@')[0]).trim();

    if (roleType === 'admin') {
      return res.json({
        success: true,
        roleType: 'admin',
        adminRole,
        message: `Verified via Gmail OTP! Signed in as ${adminRole}.`,
        data: {
          _id: staffAccount?._id || `staff-${Date.now()}`,
          name: resolvedName,
          email: cleanEmail,
          city: staffAccount?.city || city || 'Mumbai',
          category: adminRole,
          handle: handle || `@${resolvedName.toLowerCase().replace(/\s+/g, '')}`,
          role: adminRole
        }
      });
    }

    const creatorData = {
      name: resolvedName,
      email: cleanEmail,
      phone: phone || '',
      city: city || 'Mumbai',
      category: category || 'YouTuber',
      handle: handle || `@${resolvedName.toLowerCase().replace(/\s+/g, '')}`,
      channelUrl: channelUrl || '',
      goals: goals || 'Scale reach and optimize video retention',
      bio: '',
      avatarUrl: ''
    };

    if (isMongoConnected()) {
      try {
        let existing = await Creator.findOne({ email: cleanEmail });
        if (existing) {
          if (name) existing.name = resolvedName;
          if (phone) existing.phone = phone;
          await existing.save();
          return res.json({ success: true, roleType: 'creator', message: 'Gmail OTP verified! Welcome back.', data: existing });
        }
        if (mode === 'login') {
          return res.status(404).json({ success: false, message: 'No account found for this email. Please register first.' });
        }
        const created = new Creator(creatorData);
        await created.save();
        return res.status(201).json({ success: true, roleType: 'creator', message: 'Gmail OTP verified! Account created.', data: created });
      } catch (dbErr) {
        console.warn('Mongo verifyGmailOtp fallback:', dbErr.message);
      }
    }

    let existingMem = memoryStore.creators.find(c => c.email.toLowerCase() === cleanEmail);
    if (existingMem) {
      return res.json({ success: true, roleType: 'creator', message: 'Gmail OTP verified! Welcome back.', data: existingMem });
    }
    if (mode === 'login') {
      return res.status(404).json({ success: false, message: 'No account found for this email. Please register first.' });
    }

    creatorData._id = `creator-${Date.now()}`;
    memoryStore.creators.push(creatorData);
    return res.status(201).json({ success: true, roleType: 'creator', message: 'Gmail OTP verified! Account created.', data: creatorData });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getEmailNotificationLogs = (req, res) => {
  return res.json({
    success: true,
    count: (memoryStore.emailLogs || []).length,
    data: memoryStore.emailLogs || []
  });
};

export const registerCreator = async (req, res) => {
  try {
    const { name, email, phone, city, category, handle, channelUrl, goals, bio } = req.body;

    if (!name || !email) {
      return res.status(400).json({ success: false, message: 'Name and email are required' });
    }

    const creatorData = {
      name,
      email: email.toLowerCase().trim(),
      phone: phone || '',
      city: city || 'Mumbai',
      category: category || 'YouTuber',
      handle: handle || `@${name.toLowerCase().replace(/\s+/g, '')}`,
      channelUrl: channelUrl || '',
      goals: goals || 'Scale reach and optimize video retention',
      bio: bio || '',
      avatarUrl: ''
    };

    if (isMongoConnected()) {
      try {
        let existing = await Creator.findOne({ email: creatorData.email });
        if (existing) {
          Object.assign(existing, creatorData);
          await existing.save();
          return res.json({ success: true, message: 'Welcome back!', data: existing });
        }
        const created = new Creator(creatorData);
        await created.save();
        return res.status(201).json({ success: true, message: 'Account created successfully!', data: created });
      } catch (dbErr) {
        console.warn('Mongo save failed, fallback:', dbErr.message);
      }
    }

    let existingMem = memoryStore.creators.find(c => c.email.toLowerCase() === creatorData.email);
    if (existingMem) {
      Object.assign(existingMem, creatorData);
      return res.json({ success: true, message: 'Welcome back!', data: existingMem });
    }

    creatorData._id = `creator-${Date.now()}`;
    memoryStore.creators.push(creatorData);

    return res.status(201).json({ success: true, message: 'Account created successfully!', data: creatorData });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getCreators = async (req, res) => {
  try {
    let combined = [...memoryStore.creators];
    if (isMongoConnected()) {
      try {
        const dbCreators = await Creator.find().sort({ createdAt: -1 }).lean();
        if (dbCreators && dbCreators.length > 0) {
          const dbEmails = new Set(dbCreators.map(c => c.email.toLowerCase()));
          const memOnly = memoryStore.creators.filter(c => !dbEmails.has(c.email.toLowerCase()));
          combined = [...dbCreators, ...memOnly];
        }
      } catch (dbErr) {
        console.warn('Mongo getCreators fallback:', dbErr.message);
      }
    }
    return res.json({ success: true, count: combined.length, data: combined });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateCreator = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (isMongoConnected() && mongoose.Types.ObjectId.isValid(id)) {
      try {
        const updated = await Creator.findByIdAndUpdate(id, updates, { new: true });
        if (updated) return res.json({ success: true, data: updated, message: 'Profile updated' });
      } catch (dbErr) {
        console.warn('Mongo updateCreator fallback:', dbErr.message);
      }
    }

    const creator = memoryStore.creators.find(c => c._id === id || c.email === id);
    if (creator) {
      Object.assign(creator, updates);
      return res.json({ success: true, data: creator, message: 'Profile updated' });
    }

    return res.status(404).json({ success: false, message: 'Creator not found' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
