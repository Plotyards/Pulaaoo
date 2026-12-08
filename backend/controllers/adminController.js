import { memoryStore } from '../store/memoryStore.js';
import { getActorFromRequest, recordAuditLog } from '../utils/auditLogger.js';

const ALLOWED_STAFF_ROLES = ['Super Admin', 'Operations Manager', 'Service Provider'];

const requireSuperAdmin = (req, res) => {
  const { actorRole } = getActorFromRequest(req);
  if (actorRole !== 'Super Admin') {
    res.status(403).json({
      success: false,
      message: 'Access denied: Only Super Admin can perform this action.'
    });
    return false;
  }
  return true;
};

export const getAuditLogs = (req, res) => {
  if (!requireSuperAdmin(req, res)) return;

  const { role, action } = req.query;
  let logs = [...(memoryStore.auditLogs || [])];

  if (role && role !== 'all') {
    logs = logs.filter((l) => l.actorRole === role);
  }
  if (action && action !== 'all') {
    logs = logs.filter((l) => l.action === action);
  }

  return res.json({
    success: true,
    count: logs.length,
    data: logs
  });
};

export const getStaffAccounts = (req, res) => {
  const staff = memoryStore.staffAccounts || [];
  return res.json({
    success: true,
    count: staff.length,
    data: staff
  });
};

export const createStaffAccount = (req, res) => {
  if (!requireSuperAdmin(req, res)) return;

  const { name, email, role, city, specialty } = req.body;
  if (!name || !email || !role) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and role are required'
    });
  }

  const cleanEmail = email.toLowerCase().trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email address' });
  }

  if (!ALLOWED_STAFF_ROLES.includes(role)) {
    return res.status(400).json({
      success: false,
      message: `Invalid role. Allowed roles: ${ALLOWED_STAFF_ROLES.join(', ')}`
    });
  }

  const exists = (memoryStore.staffAccounts || []).some((s) => s.email.toLowerCase() === cleanEmail);
  if (exists) {
    return res.status(409).json({
      success: false,
      message: `A staff account with ${cleanEmail} already exists`
    });
  }

  const actor = getActorFromRequest(req);
  const newStaff = {
    _id: `staff-${Date.now()}`,
    name: name.trim(),
    email: cleanEmail,
    role,
    city: (city || 'Mumbai').trim(),
    specialty: (specialty || role).trim(),
    isActive: true,
    createdBy: `${actor.actorName} (${actor.actorRole})`,
    createdAt: new Date().toISOString()
  };

  memoryStore.staffAccounts.unshift(newStaff);

  recordAuditLog({
    action: 'STAFF_CREATED',
    entityType: 'staff',
    entityId: newStaff._id,
    summary: `Created ${role} account for ${newStaff.name} (${newStaff.email})`,
    details: { name: newStaff.name, email: newStaff.email, role: newStaff.role },
    ...actor
  });

  return res.status(201).json({
    success: true,
    message: `${role} account created for ${newStaff.name}`,
    data: newStaff
  });
};

export const updateStaffAccount = (req, res) => {
  if (!requireSuperAdmin(req, res)) return;

  const { id } = req.params;
  const { role, isActive, specialty, city } = req.body;
  const idx = (memoryStore.staffAccounts || []).findIndex((s) => s._id === id);

  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'Staff account not found' });
  }

  const target = memoryStore.staffAccounts[idx];
  if (role !== undefined) {
    if (!ALLOWED_STAFF_ROLES.includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role' });
    }
    target.role = role;
  }
  if (isActive !== undefined) target.isActive = Boolean(isActive);
  if (specialty !== undefined) target.specialty = specialty.trim();
  if (city !== undefined) target.city = city.trim();

  const actor = getActorFromRequest(req);
  recordAuditLog({
    action: 'STAFF_UPDATED',
    entityType: 'staff',
    entityId: target._id,
    summary: `Updated staff account ${target.name} (${target.role}, ${target.isActive ? 'Active' : 'Disabled'})`,
    details: { role: target.role, isActive: target.isActive },
    ...actor
  });

  return res.json({
    success: true,
    message: `Updated ${target.name}`,
    data: target
  });
};

export const deleteStaffAccount = (req, res) => {
  if (!requireSuperAdmin(req, res)) return;

  const { id } = req.params;
  if (id === 'staff-super-1') {
    return res.status(400).json({ success: false, message: 'Primary Super Admin account cannot be deleted' });
  }

  const idx = (memoryStore.staffAccounts || []).findIndex((s) => s._id === id);
  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'Staff account not found' });
  }

  const [removed] = memoryStore.staffAccounts.splice(idx, 1);
  const actor = getActorFromRequest(req);
  recordAuditLog({
    action: 'STAFF_DELETED',
    entityType: 'staff',
    entityId: removed._id,
    summary: `Removed ${removed.role} account for ${removed.name} (${removed.email})`,
    details: { email: removed.email, role: removed.role },
    ...actor
  });

  return res.json({
    success: true,
    message: `Removed staff account ${removed.name}`
  });
};
