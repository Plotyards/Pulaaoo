import mongoose from 'mongoose';
import { Order } from '../models/Order.js';
import { memoryStore } from '../store/memoryStore.js';
import { isMongoConnected } from '../config/db.js';
import { sendOrderNotification } from '../services/emailService.js';
import { getActorFromRequest, recordAuditLog } from '../utils/auditLogger.js';
import { getRazorpayInstance, verifyRazorpaySignature } from './paymentController.js';

const buildOrderQuery = (id) => {
  if (mongoose.Types.ObjectId.isValid(id)) {
    return { $or: [{ _id: id }, { orderId: id }] };
  }
  return { orderId: id };
};

export const createOrder = async (req, res) => {
  try {
    const {
      creatorId,
      creatorName,
      creatorEmail,
      creatorPhone,
      creatorHandle,
      serviceId,
      serviceTitle,
      pricing,
      brief
    } = req.body;

    if (!creatorName || !creatorEmail || !serviceId) {
      return res.status(400).json({
        success: false,
        message: 'Creator Name, Email, and Service are required'
      });
    }

    const uniqueOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const totalAmount = Number(pricing?.totalAmount ?? 500);
    const isFreeOrder = totalAmount === 0 || serviceId === 'free-social-media-manager' || serviceId === 'social-media-manager';
    const deliveryHours = brief?.deliveryTiming === '12h' ? 12 : brief?.deliveryTiming === '24h' ? 24 : 48;

    // Verify Razorpay payment signature for paid orders when Razorpay is configured
    if (!isFreeOrder && totalAmount > 0 && getRazorpayInstance()) {
      const razorpay_order_id = pricing?.razorpayOrderId;
      const razorpay_payment_id = pricing?.razorpayPaymentId;
      const razorpay_signature = pricing?.razorpaySignature;

      if (!verifyRazorpaySignature({ razorpay_order_id, razorpay_payment_id, razorpay_signature })) {
        return res.status(400).json({
          success: false,
          message: 'Payment verification failed. Please complete Razorpay checkout.'
        });
      }
    }

    const newOrderData = {
      orderId: uniqueOrderId,
      creatorId: creatorId || `creator-${Date.now()}`,
      creatorName,
      creatorEmail,
      creatorPhone: creatorPhone || '',
      creatorHandle: creatorHandle || '',
      serviceId,
      serviceTitle: serviceTitle || 'Pulaaoo Creator Service',
      status: 'order_confirmed',
      pricing: {
        baseAmount: pricing?.baseAmount ?? 500,
        discountAmount: pricing?.discountAmount ?? 0,
        taxAmount: pricing?.taxAmount ?? 0,
        totalAmount: isFreeOrder ? 0 : totalAmount,
        currency: 'INR',
        isLifetime: Boolean(pricing?.isLifetime),
        paymentMethod: isFreeOrder ? 'FREE (₹0)' : (pricing?.paymentMethod || 'Razorpay'),
        paymentStatus: 'paid',
        transactionId: pricing?.razorpayPaymentId || pricing?.transactionId || `TXN-${Date.now().toString().slice(-8)}`,
        razorpayOrderId: pricing?.razorpayOrderId || '',
        razorpayPaymentId: pricing?.razorpayPaymentId || '',
        couponCode: pricing?.couponCode || ''
      },
      brief: {
        goal: brief?.goal || '',
        footageUrl: brief?.footageUrl || '',
        socialLink: brief?.socialLink || '',
        instructions: brief?.instructions || '',
        targetAudience: brief?.targetAudience || '',
        referenceLinks: brief?.referenceLinks || '',
        deliveryTiming: brief?.deliveryTiming || '',
        shootLocation: brief?.shootLocation || '',
        shootDate: brief?.shootDate || ''
      },
      delivery: {
        expectedDate: new Date(Date.now() + 3600000 * deliveryHours).toISOString(),
        deliverableUrl: '',
        deliveryNotes: '',
        deliveredAt: null
      },
      assignedTo: {
        name: 'Pulaaoo Team Lead',
        role: 'Creative Operations',
        email: 'ops@pulaaoo.in'
      },
      clarificationNeeded: false,
      messages: [
        {
          _id: `msg-${Date.now()}`,
          sender: 'system',
          senderName: 'Pulaaoo System',
          text: `Order #${uniqueOrderId} confirmed! Payment received via ${pricing?.paymentMethod || 'UPI'}. Our team is reviewing your creative brief.`,
          timestamp: new Date().toISOString()
        }
      ],
      review: null,
      createdAt: new Date().toISOString()
    };

    if (isMongoConnected()) {
      try {
        const order = new Order(newOrderData);
        await order.save();
        sendOrderNotification({ eventType: 'order_created', order }).catch(() => {});
        return res.status(201).json({
          success: true,
          message: 'Order placed successfully',
          data: order
        });
      } catch (dbErr) {
        console.warn('MongoDB save failed, falling back to memoryStore:', dbErr.message);
      }
    }

    newOrderData._id = `ord-${Date.now()}`;
    memoryStore.orders.unshift(newOrderData);
    sendOrderNotification({ eventType: 'order_created', order: newOrderData }).catch(() => {});

    return res.status(201).json({
      success: true,
      message: 'Order confirmed successfully',
      data: newOrderData
    });
  } catch (err) {
    console.error('Error creating order:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const { creatorId, creatorEmail, status, search } = req.query;

    let combinedOrders = [...memoryStore.orders];

    if (isMongoConnected()) {
      try {
        const dbOrders = await Order.find().sort({ createdAt: -1 }).lean();
        if (dbOrders && dbOrders.length > 0) {
          const dbOrderIds = new Set(dbOrders.map(o => o.orderId));
          const memOnly = memoryStore.orders.filter(o => !dbOrderIds.has(o.orderId));
          combinedOrders = [...dbOrders, ...memOnly];
        }
      } catch (dbErr) {
        console.warn('MongoDB read failed, using memoryStore:', dbErr.message);
      }
    }

    let filtered = combinedOrders;

    if (creatorId) {
      filtered = filtered.filter(o => o.creatorId === creatorId);
    } else if (creatorEmail) {
      filtered = filtered.filter(o => o.creatorEmail?.toLowerCase() === creatorEmail.toLowerCase());
    }

    if (status && status !== 'all') {
      filtered = filtered.filter(o => o.status === status);
    }

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(o =>
        o.orderId?.toLowerCase().includes(q) ||
        o.creatorName?.toLowerCase().includes(q) ||
        o.creatorHandle?.toLowerCase().includes(q) ||
        o.serviceTitle?.toLowerCase().includes(q)
      );
    }

    return res.json({ success: true, count: filtered.length, data: filtered });
  } catch (err) {
    console.error('Error getting orders:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    if (isMongoConnected()) {
      try {
        const order = await Order.findOne(buildOrderQuery(id));
        if (order) return res.json({ success: true, data: order });
      } catch (dbErr) {
        console.warn('Mongo getOrderById fallback:', dbErr.message);
      }
    }

    const found = memoryStore.orders.find(o => o._id === id || o.orderId === id);
    if (found) {
      return res.json({ success: true, data: found });
    }

    return res.status(404).json({ success: false, message: 'Order not found' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, clarificationNeeded, expectedDate } = req.body;

    if (isMongoConnected()) {
      try {
        const updatePayload = { status };
        if (clarificationNeeded !== undefined) updatePayload.clarificationNeeded = clarificationNeeded;
        if (expectedDate) updatePayload['delivery.expectedDate'] = new Date(expectedDate);

        const updated = await Order.findOneAndUpdate(
          buildOrderQuery(id),
          {
            $set: updatePayload,
            $push: {
              messages: {
                sender: 'system',
                senderName: 'Order Lifecycle',
                text: `Status updated to: ${status.replace('_', ' ').toUpperCase()}`,
                timestamp: new Date()
              }
            }
          },
          { new: true }
        );
        if (updated) {
          recordAuditLog({
            action: 'ORDER_STATUS_UPDATED',
            entityType: 'order',
            entityId: updated.orderId || id,
            summary: `Changed order #${updated.orderId || id} status to ${status.replace('_', ' ').toUpperCase()}`,
            details: { status },
            ...getActorFromRequest(req)
          });
          sendOrderNotification({ eventType: 'status_updated', order: updated }).catch(() => {});
          return res.json({ success: true, data: updated, message: 'Order status updated' });
        }
      } catch (dbErr) {
        console.warn('Mongo updateOrderStatus fallback:', dbErr.message);
      }
    }

    const order = memoryStore.orders.find(o => o._id === id || o.orderId === id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    order.status = status;
    if (clarificationNeeded !== undefined) order.clarificationNeeded = clarificationNeeded;
    if (expectedDate) {
      if (!order.delivery) order.delivery = {};
      order.delivery.expectedDate = expectedDate;
    }

    if (!order.messages) order.messages = [];
    order.messages.push({
      _id: `msg-${Date.now()}`,
      sender: 'system',
      senderName: 'Order Lifecycle',
      text: `Status updated to: ${status.replace('_', ' ').toUpperCase()}`,
      timestamp: new Date().toISOString()
    });

    recordAuditLog({
      action: 'ORDER_STATUS_UPDATED',
      entityType: 'order',
      entityId: order.orderId || id,
      summary: `Changed order #${order.orderId || id} status to ${status.replace('_', ' ').toUpperCase()}`,
      details: { status },
      ...getActorFromRequest(req)
    });
    sendOrderNotification({ eventType: 'status_updated', order }).catch(() => {});
    return res.json({ success: true, data: order, message: 'Order status updated' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const assignOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role, email } = req.body;

    const assignedObj = {
      name: name || 'Assigned Specialist',
      role: role || 'Editor / Strategist',
      email: email || 'talent@pulaaoo.in'
    };

    if (isMongoConnected()) {
      try {
        const updated = await Order.findOneAndUpdate(
          buildOrderQuery(id),
          {
            $set: { assignedTo: assignedObj },
            $push: {
              messages: {
                sender: 'system',
                senderName: 'System',
                text: `Order assigned to ${assignedObj.name} (${assignedObj.role})`,
                timestamp: new Date()
              }
            }
          },
          { new: true }
        );
        if (updated) {
          recordAuditLog({
            action: 'ORDER_ASSIGNED',
            entityType: 'order',
            entityId: updated.orderId || id,
            summary: `Assigned order #${updated.orderId || id} to ${assignedObj.name}`,
            details: assignedObj,
            ...getActorFromRequest(req)
          });
          sendOrderNotification({
            eventType: 'order_assigned',
            order: updated,
            extra: { assignedTo: assignedObj.name }
          }).catch(() => {});
          return res.json({ success: true, data: updated, message: 'Order assigned' });
        }
      } catch (dbErr) {
        console.warn('Mongo assignOrder fallback:', dbErr.message);
      }
    }

    const order = memoryStore.orders.find(o => o._id === id || o.orderId === id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    order.assignedTo = assignedObj;
    if (!order.messages) order.messages = [];
    order.messages.push({
      _id: `msg-${Date.now()}`,
      sender: 'system',
      senderName: 'System',
      text: `Order assigned to ${assignedObj.name} (${assignedObj.role})`,
      timestamp: new Date().toISOString()
    });

    recordAuditLog({
      action: 'ORDER_ASSIGNED',
      entityType: 'order',
      entityId: order.orderId || id,
      summary: `Assigned order #${order.orderId || id} to ${assignedObj.name}`,
      details: assignedObj,
      ...getActorFromRequest(req)
    });
    sendOrderNotification({
      eventType: 'order_assigned',
      order,
      extra: { assignedTo: assignedObj.name }
    }).catch(() => {});
    return res.json({ success: true, data: order, message: 'Order assigned' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const deliverOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { deliverableUrl, deliveryNotes } = req.body;

    if (!deliverableUrl) {
      return res.status(400).json({ success: false, message: 'Deliverable URL is required' });
    }

    const deliveryPayload = {
      'delivery.deliverableUrl': deliverableUrl,
      'delivery.deliveryNotes': deliveryNotes || 'Deliverables uploaded and ready for download.',
      'delivery.deliveredAt': new Date(),
      status: 'delivered'
    };

    if (isMongoConnected()) {
      try {
        const updated = await Order.findOneAndUpdate(
          buildOrderQuery(id),
          {
            $set: deliveryPayload,
            $push: {
              messages: {
                sender: 'admin',
                senderName: 'Operations Lead',
                text: `🎉 Deliverables published! Access files: ${deliverableUrl}`,
                timestamp: new Date()
              }
            }
          },
          { new: true }
        );
        if (updated) {
          recordAuditLog({
            action: 'ORDER_DELIVERED',
            entityType: 'order',
            entityId: updated.orderId || id,
            summary: `Published deliverable for order #${updated.orderId || id}`,
            details: { deliverableUrl },
            ...getActorFromRequest(req)
          });
          sendOrderNotification({ eventType: 'order_delivered', order: updated }).catch(() => {});
          return res.json({ success: true, data: updated, message: 'Deliverables published to creator' });
        }
      } catch (dbErr) {
        console.warn('Mongo deliverOrder fallback:', dbErr.message);
      }
    }

    const order = memoryStore.orders.find(o => o._id === id || o.orderId === id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    order.status = 'delivered';
    if (!order.delivery) order.delivery = {};
    order.delivery.deliverableUrl = deliverableUrl;
    order.delivery.deliveryNotes = deliveryNotes || 'Deliverables uploaded and ready for review.';
    order.delivery.deliveredAt = new Date().toISOString();

    if (!order.messages) order.messages = [];
    order.messages.push({
      _id: `msg-${Date.now()}`,
      sender: 'admin',
      senderName: 'Operations Lead',
      text: `🎉 Deliverables published! Access files: ${deliverableUrl}`,
      timestamp: new Date().toISOString()
    });

    recordAuditLog({
      action: 'ORDER_DELIVERED',
      entityType: 'order',
      entityId: order.orderId || id,
      summary: `Published deliverable for order #${order.orderId || id}`,
      details: { deliverableUrl },
      ...getActorFromRequest(req)
    });
    sendOrderNotification({ eventType: 'order_delivered', order }).catch(() => {});
    return res.json({ success: true, data: order, message: 'Deliverable published' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const addMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const { text, sender, senderName } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: 'Message text is required' });
    }

    const msgObj = {
      sender: sender || 'creator',
      senderName: senderName || 'Creator',
      text: text.trim(),
      timestamp: new Date().toISOString()
    };

    if (isMongoConnected()) {
      try {
        const updated = await Order.findOneAndUpdate(
          buildOrderQuery(id),
          { $push: { messages: msgObj } },
          { new: true }
        );
        if (updated) {
          if (msgObj.sender === 'admin') {
            recordAuditLog({
              action: 'ORDER_MESSAGE_SENT',
              entityType: 'order',
              entityId: updated.orderId || id,
              summary: `Sent message on order #${updated.orderId || id}: "${msgObj.text.slice(0, 60)}"`,
              details: { text: msgObj.text },
              ...getActorFromRequest(req)
            });
          }
          sendOrderNotification({
            eventType: 'new_message',
            order: updated,
            extra: { senderRole: msgObj.sender, senderName: msgObj.senderName, text: msgObj.text }
          }).catch(() => {});
          return res.json({ success: true, data: updated, message: 'Message sent' });
        }
      } catch (dbErr) {
        console.warn('Mongo addMessage fallback:', dbErr.message);
      }
    }

    const order = memoryStore.orders.find(o => o._id === id || o.orderId === id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    if (!order.messages) order.messages = [];
    order.messages.push({ _id: `msg-${Date.now()}`, ...msgObj });

    if (msgObj.sender === 'admin') {
      recordAuditLog({
        action: 'ORDER_MESSAGE_SENT',
        entityType: 'order',
        entityId: order.orderId || id,
        summary: `Sent message on order #${order.orderId || id}: "${msgObj.text.slice(0, 60)}"`,
        details: { text: msgObj.text },
        ...getActorFromRequest(req)
      });
    }
    sendOrderNotification({
      eventType: 'new_message',
      order,
      extra: { senderRole: msgObj.sender, senderName: msgObj.senderName, text: msgObj.text }
    }).catch(() => {});
    return res.json({ success: true, data: order, message: 'Message sent' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const addReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;

    const reviewObj = {
      rating: Number(rating) || 5,
      comment: comment || '',
      reviewedAt: new Date().toISOString()
    };

    if (isMongoConnected()) {
      try {
        const updated = await Order.findOneAndUpdate(
          buildOrderQuery(id),
          { $set: { review: reviewObj, status: 'completed' } },
          { new: true }
        );
        if (updated) return res.json({ success: true, data: updated, message: 'Review recorded' });
      } catch (dbErr) {
        console.warn('Mongo addReview fallback:', dbErr.message);
      }
    }

    const order = memoryStore.orders.find(o => o._id === id || o.orderId === id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    order.review = reviewObj;
    order.status = 'completed';

    return res.json({ success: true, data: order, message: 'Review recorded! Order completed.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
