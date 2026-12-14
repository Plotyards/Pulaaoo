import nodemailer from 'nodemailer';
import { memoryStore } from '../store/memoryStore.js';

const getSmtpConfig = () => {
  const host = (process.env.SMTP_HOST || '').trim();
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;
  const user = (process.env.SMTP_USER || process.env.GMAIL_USER || '').trim();
  const pass = (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || '').trim();
  const from = (process.env.SMTP_FROM || `"PULAAOO Creator Platform" <${user}>`).trim();
  return { host, port, secure, user, pass, from };
};

let cachedTransporter = null;
let cachedCacheKey = '';

const getTransporter = () => {
  const { host, port, secure, user, pass } = getSmtpConfig();
  if (!user || !pass) return null;

  const cacheKey = `${host}|${port}|${secure}|${user}`;
  if (!cachedTransporter || cachedCacheKey !== cacheKey) {
    cachedTransporter = host
      ? nodemailer.createTransport({
          host,
          port,
          secure,
          auth: { user, pass }
        })
      : nodemailer.createTransport({
          service: 'gmail',
          auth: { user, pass }
        });
    cachedCacheKey = cacheKey;
  }
  return cachedTransporter;
};

export const getTeamNotificationEmails = () => {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@pulaaoo.in').trim();
  const opsEmail = (process.env.OPS_MANAGER_EMAIL || adminEmail).trim();
  const providerEmail = (process.env.PROVIDER_EMAIL || adminEmail).trim();
  return { adminEmail, opsEmail, providerEmail };
};

const recordEmailLog = (entry) => {
  if (!memoryStore.emailLogs) memoryStore.emailLogs = [];
  memoryStore.emailLogs.unshift({
    id: `mail-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    ...entry
  });
  if (memoryStore.emailLogs.length > 100) {
    memoryStore.emailLogs.length = 100;
  }
};

export const sendEmail = async ({ to, subject, html, text }) => {
  const recipients = Array.isArray(to) ? [...new Set(to.filter(Boolean))] : [to].filter(Boolean);
  if (recipients.length === 0) {
    return { success: false, sentViaSmtp: false, reason: 'No recipients' };
  }

  const transporter = getTransporter();
  const { from } = getSmtpConfig();

  if (!transporter) {
    console.log(`\n📧 [EMAIL PREVIEW - Configure SMTP_HOST/SMTP_USER/SMTP_PASS (or GMAIL_USER/GMAIL_APP_PASSWORD) in backend/.env]`);
    console.log(`   To: ${recipients.join(', ')}`);
    console.log(`   Subject: ${subject}`);
    console.log(`   Body: ${text || '(HTML email)'}\n`);
    recordEmailLog({ to: recipients, subject, text, status: 'preview_logged' });
    return { success: true, sentViaSmtp: false };
  }

  try {
    const info = await transporter.sendMail({
      from,
      to: recipients.join(', '),
      subject,
      text,
      html
    });
    recordEmailLog({ to: recipients, subject, text, status: 'sent', messageId: info.messageId });
    return { success: true, sentViaSmtp: true, messageId: info.messageId };
  } catch (err) {
    // Reset cached transporter and retry once on transient SMTP socket drops
    cachedTransporter = null;
    try {
      const freshTransporter = getTransporter();
      const info = await freshTransporter.sendMail({
        from,
        to: recipients.join(', '),
        subject,
        text,
        html
      });
      recordEmailLog({ to: recipients, subject, text, status: 'sent', messageId: info.messageId });
      return { success: true, sentViaSmtp: true, messageId: info.messageId };
    } catch (retryErr) {
      console.error('❌ SMTP send error:', retryErr.message);
      recordEmailLog({ to: recipients, subject, text, status: 'failed', error: retryErr.message });
      return { success: false, sentViaSmtp: false, error: retryErr.message };
    }
  }
};

export const sendOtpEmail = async ({ to, otp, name = 'Creator', role = 'Creator' }) => {
  const subject = `${otp} is your PULAAOO Gmail Login OTP`;
  const text = `Hi ${name},\n\nYour 6-digit OTP to sign in to PULAAOO (${role}) is: ${otp}\n\nThis code is valid for 10 minutes. Do not share it with anyone.\n\n- Team PULAAOO`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #140124; color: #ffffff; padding: 28px; border-radius: 16px; border: 2px solid #B8F500;">
      <div style="font-size: 22px; font-weight: 800; letter-spacing: -0.5px; margin-bottom: 12px;">
        PULAA<span style="color: #B8F500;">OO</span>
      </div>
      <p style="color: #D4C3EC; font-size: 14px; line-height: 1.5;">
        Hi <strong>${name}</strong>, use this 6-digit OTP to verify your Gmail and sign in as <strong>${role}</strong>:
      </p>
      <div style="background: #1D0233; border: 1px dashed #B8F500; border-radius: 12px; padding: 18px; text-align: center; margin: 20px 0;">
        <span style="font-family: monospace; font-size: 32px; font-weight: 900; letter-spacing: 8px; color: #B8F500;">${otp}</span>
      </div>
      <p style="color: #9E88BD; font-size: 12px;">
        Valid for 10 minutes. If you didn't request this login, you can safely ignore this email.
      </p>
    </div>
  `;
  return sendEmail({ to, subject, html, text });
};

export const sendOrderNotification = async ({ eventType, order, extra = {} }) => {
  if (!order) return;
  const { adminEmail, opsEmail, providerEmail } = getTeamNotificationEmails();
  const orderId = order.orderId || order._id;
  const serviceTitle = order.serviceTitle || 'Creator Service';
  const amount = order.pricing?.totalPaid ?? order.pricing?.basePrice ?? 0;

  const wrapHtml = (heading, bodyHtml) => `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; background: #140124; color: #ffffff; padding: 24px; border-radius: 16px; border: 1px solid #5E189B;">
      <div style="font-size: 20px; font-weight: 800; margin-bottom: 10px;">
        PULAA<span style="color: #B8F500;">OO</span> <span style="font-size: 11px; color: #9E88BD; font-family: monospace;">NOTIFICATION</span>
      </div>
      <h2 style="color: #B8F500; font-size: 18px; margin: 8px 0 14px;">${heading}</h2>
      <div style="color: #D4C3EC; font-size: 14px; line-height: 1.6;">${bodyHtml}</div>
      <hr style="border: none; border-top: 1px solid #450F73; margin: 18px 0;" />
      <div style="font-size: 12px; color: #9E88BD;">
        Order ID: <strong style="color: #fff;">${orderId}</strong> • Service: <strong style="color: #fff;">${serviceTitle}</strong> • Status: <strong style="color: #B8F500;">${order.status}</strong>
      </div>
    </div>
  `;

  if (eventType === 'order_created') {
    await sendEmail({
      to: order.creatorEmail,
      subject: `✅ Order Confirmed (${orderId}) — ${serviceTitle}`,
      text: `Hi ${order.creatorName}, your order ${orderId} for ${serviceTitle} (₹${amount}) is confirmed! Track it in your PULAAOO Dashboard.`,
      html: wrapHtml(
        'Order Confirmed!',
        `<p>Hi <strong>${order.creatorName}</strong>, your booking for <strong>${serviceTitle}</strong> (₹${amount}) is confirmed.</p><p>You can track live progress and chat with our production team in your Dashboard.</p>`
      )
    });

    await sendEmail({
      to: [adminEmail, opsEmail],
      subject: `🆕 New Order ${orderId}: ${serviceTitle} by ${order.creatorName}`,
      text: `New order ${orderId} from ${order.creatorName} (${order.creatorEmail}) for ${serviceTitle} — ₹${amount}.`,
      html: wrapHtml(
        'New Creator Order Received',
        `<p><strong>Creator:</strong> ${order.creatorName} (${order.creatorEmail})</p><p><strong>Amount Paid:</strong> ₹${amount}</p><p>Please review the brief and assign a specialist in Admin Ops.</p>`
      )
    });
    return;
  }

  if (eventType === 'status_updated') {
    await sendEmail({
      to: [order.creatorEmail, opsEmail],
      subject: `📦 Order ${orderId} Update: ${order.status}`,
      text: `Order ${orderId} (${serviceTitle}) status updated to: ${order.status}.`,
      html: wrapHtml(
        `Order Status: ${order.status}`,
        `<p>Hi <strong>${order.creatorName}</strong>, your order <strong>${orderId}</strong> has moved to <strong>${order.status}</strong>.</p>`
      )
    });
    return;
  }

  if (eventType === 'order_assigned') {
    const specialistName = extra.assignedTo || order.assignedTo || 'Specialist';
    const specialistEmail = extra.assignedEmail || providerEmail;
    await sendEmail({
      to: [specialistEmail, opsEmail, adminEmail],
      subject: `🎯 Assigned Order ${orderId} to ${specialistName}`,
      text: `Order ${orderId} (${serviceTitle}) for ${order.creatorName} has been assigned to ${specialistName}.`,
      html: wrapHtml(
        `Order Assigned to ${specialistName}`,
        `<p><strong>Creator:</strong> ${order.creatorName}</p><p><strong>Assigned Specialist:</strong> ${specialistName}</p><p>Please review the brief and begin production.</p>`
      )
    });

    await sendEmail({
      to: order.creatorEmail,
      subject: `👨‍💻 Specialist Assigned to ${orderId} (${specialistName})`,
      text: `Hi ${order.creatorName}, ${specialistName} has been assigned to your order ${orderId} (${serviceTitle}).`,
      html: wrapHtml(
        'Specialist Assigned!',
        `<p>Hi <strong>${order.creatorName}</strong>, <strong>${specialistName}</strong> is now working on your <strong>${serviceTitle}</strong> order.</p>`
      )
    });
    return;
  }

  if (eventType === 'order_delivered') {
    await sendEmail({
      to: [order.creatorEmail, opsEmail],
      subject: `🎉 Deliverable Ready for ${orderId} — ${serviceTitle}`,
      text: `Hi ${order.creatorName}, your deliverable for ${orderId} is ready! Link: ${order.deliverableUrl || 'Check Dashboard'}`,
      html: wrapHtml(
        'Your Deliverable is Ready!',
        `<p>Hi <strong>${order.creatorName}</strong>, your <strong>${serviceTitle}</strong> deliverable is ready for review.</p><p><strong>Deliverable Link:</strong> ${order.deliverableUrl || 'Open Dashboard to download'}</p>`
      )
    });
    return;
  }

  if (eventType === 'new_message') {
    const senderRole = extra.senderRole || 'creator';
    const senderName = extra.senderName || 'User';
    const msgText = extra.text || '';
    const recipients = senderRole === 'creator'
      ? [opsEmail, adminEmail, providerEmail]
      : [order.creatorEmail];

    await sendEmail({
      to: recipients,
      subject: `💬 New Message on ${orderId} from ${senderName}`,
      text: `${senderName} (${senderRole}) sent a message on ${orderId}: "${msgText}"`,
      html: wrapHtml(
        `New Message from ${senderName}`,
        `<p><strong>Role:</strong> ${senderRole}</p><p><strong>Message:</strong> "${msgText}"</p>`
      )
    });
  }
};
