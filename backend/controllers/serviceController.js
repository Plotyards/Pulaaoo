import mongoose from 'mongoose';
import { Service } from '../models/Service.js';
import { memoryStore } from '../store/memoryStore.js';
import { isMongoConnected } from '../config/db.js';
import { getActorFromRequest, recordAuditLog } from '../utils/auditLogger.js';

export const getServices = async (req, res) => {
  try {
    if (isMongoConnected()) {
      try {
        const services = await Service.find().sort({ createdAt: 1 });
        if (services && services.length > 0) {
          return res.json({ success: true, count: services.length, data: services });
        }
      } catch (dbErr) {
        console.warn('Mongo getServices fallback:', dbErr.message);
      }
    }
    return res.json({ success: true, count: memoryStore.services.length, data: memoryStore.services });
  } catch (err) {
    console.error('Error fetching services:', err);
    return res.json({ success: true, count: memoryStore.services.length, data: memoryStore.services });
  }
};

export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { price, turnaround, badge, isActive, title, description } = req.body;

    if (isMongoConnected()) {
      try {
        const query = mongoose.Types.ObjectId.isValid(id)
          ? { $or: [{ _id: id }, { serviceId: id }] }
          : { serviceId: id };

        const updateFields = {};
        if (price !== undefined) updateFields.price = Number(price);
        if (turnaround !== undefined) updateFields.turnaround = turnaround;
        if (badge !== undefined) updateFields.badge = badge;
        if (isActive !== undefined) updateFields.isActive = Boolean(isActive);
        if (title !== undefined) updateFields.title = title;
        if (description !== undefined) updateFields.description = description;

        const updated = await Service.findOneAndUpdate(query, updateFields, { new: true });
        if (updated) {
          const actor = getActorFromRequest(req);
          recordAuditLog({
            action: 'SERVICE_UPDATED',
            entityType: 'service',
            entityId: updated.serviceId || id,
            summary: `Updated service "${updated.title}" (₹${updated.price}, ${updated.turnaround})`,
            details: updateFields,
            ...actor
          });
          return res.json({ success: true, data: updated, message: 'Service updated in DB' });
        }
      } catch (dbErr) {
        console.warn('Mongo updateService fallback:', dbErr.message);
      }
    }

    // In-memory update
    const index = memoryStore.services.findIndex(s => s._id === id || s.serviceId === id);
    if (index !== -1) {
      if (price !== undefined) memoryStore.services[index].price = Number(price);
      if (turnaround !== undefined) memoryStore.services[index].turnaround = turnaround;
      if (badge !== undefined) memoryStore.services[index].badge = badge;
      if (isActive !== undefined) memoryStore.services[index].isActive = Boolean(isActive);
      if (title !== undefined) memoryStore.services[index].title = title;
      if (description !== undefined) memoryStore.services[index].description = description;

      const actor = getActorFromRequest(req);
      const updatedSrv = memoryStore.services[index];
      recordAuditLog({
        action: 'SERVICE_UPDATED',
        entityType: 'service',
        entityId: updatedSrv.serviceId || id,
        summary: `Updated service "${updatedSrv.title}" (₹${updatedSrv.price}, ${updatedSrv.turnaround})`,
        details: { price, turnaround, badge, isActive },
        ...actor
      });

      return res.json({
        success: true,
        data: updatedSrv,
        message: 'Service updated in platform catalogue'
      });
    }

    return res.status(404).json({ success: false, message: 'Service not found' });
  } catch (err) {
    console.error('Error updating service:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};
