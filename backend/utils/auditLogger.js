import { memoryStore } from '../store/memoryStore.js';

/**
 * Extracts actor metadata from request headers or body so Super Admin
 * can track which role and user performed every change.
 */
export const getActorFromRequest = (req) => {
  const headerRole = req.headers['x-admin-role'];
  const headerName = req.headers['x-admin-name'];
  const headerEmail = req.headers['x-admin-email'];

  return {
    actorRole: (headerRole || req.body?.actorRole || 'Admin').trim(),
    actorName: (headerName || req.body?.actorName || headerRole || 'Admin User').trim(),
    actorEmail: (headerEmail || req.body?.actorEmail || '').trim().toLowerCase()
  };
};

/**
 * Records an immutable audit entry in memoryStore.auditLogs (newest first).
 */
export const recordAuditLog = ({
  action,
  entityType,
  entityId,
  summary,
  details = {},
  actorRole = 'Admin',
  actorName = 'Admin User',
  actorEmail = ''
}) => {
  if (!Array.isArray(memoryStore.auditLogs)) {
    memoryStore.auditLogs = [];
  }

  const entry = {
    _id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    action,
    entityType,
    entityId: String(entityId || ''),
    summary,
    details,
    actorRole,
    actorName,
    actorEmail,
    timestamp: new Date().toISOString()
  };

  memoryStore.auditLogs.unshift(entry);
  if (memoryStore.auditLogs.length > 500) {
    memoryStore.auditLogs.length = 500;
  }
  return entry;
};
