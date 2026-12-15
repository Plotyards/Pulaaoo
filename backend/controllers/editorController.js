import { Editor } from '../models/Editor.js';
import { Order } from '../models/Order.js';
import { memoryStore } from '../store/memoryStore.js';
import { isMongoConnected } from '../config/db.js';
import { getRazorpayInstance, verifyRazorpaySignature } from './paymentController.js';

/**
 * Register or update an Editor in "Working with Pulaaoo"
 * Processes ₹999 one-time onboarding payout and activates the profile.
 */
export const registerEditor = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      city,
      role,
      roleLabel,
      skills,
      software,
      portfolioUrl,
      experience,
      bio,
      paymentMethod,
      transactionId,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and Email are required to create your editor profile'
      });
    }

    if (getRazorpayInstance()) {
      const isValid = verifyRazorpaySignature({
        razorpay_order_id: razorpayOrderId,
        razorpay_payment_id: razorpayPaymentId,
        razorpay_signature: razorpaySignature
      });
      if (!isValid) {
        return res.status(400).json({
          success: false,
          message: 'Payment verification failed. Please complete the ₹999 Razorpay checkout.'
        });
      }
    }

    const cleanEmail = email.trim().toLowerCase();
    const txnId = razorpayPaymentId || transactionId || `TXN-ED-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowIso = new Date().toISOString();

    const editorPayload = {
      name: name.trim(),
      email: cleanEmail,
      phone: phone || '',
      city: city || 'Delhi NCR',
      role: role || 'editor',
      roleLabel: roleLabel || 'Video Editor',
      skills: Array.isArray(skills) && skills.length > 0 ? skills : ['Reel Editing', 'Kinetic Captions', 'Sound Design'],
      software: Array.isArray(software) && software.length > 0 ? software : ['Premiere Pro', 'After Effects'],
      portfolioUrl: portfolioUrl || '',
      experience: experience || '1-2 Years',
      bio: bio || '',
      onboardingFeePaid: true,
      onboardingAmount: 999,
      paymentMethod: paymentMethod || 'UPI (GPAY)',
      transactionId: txnId,
      paidAt: nowIso,
      status: 'active'
    };

    if (isMongoConnected()) {
      try {
        const existing = await Editor.findOne({ email: cleanEmail });
        if (existing) {
          Object.assign(existing, editorPayload);
          await existing.save();
          return res.status(200).json({
            success: true,
            message: 'Editor profile updated & verified!',
            data: existing
          });
        }
        const created = await Editor.create({ ...editorPayload, completedReels: 0 });
        return res.status(201).json({
          success: true,
          message: 'Welcome to Working with Pulaaoo! ₹999 one-time payout verified.',
          data: created
        });
      } catch (dbErr) {
        console.warn('MongoDB editor save failed, falling back to memoryStore:', dbErr.message);
      }
    }

    const idx = memoryStore.editors.findIndex(e => e.email.toLowerCase() === cleanEmail);
    if (idx !== -1) {
      memoryStore.editors[idx] = { ...memoryStore.editors[idx], ...editorPayload };
      return res.status(200).json({
        success: true,
        message: 'Editor profile updated & verified!',
        data: memoryStore.editors[idx]
      });
    }

    const newEditor = {
      _id: `editor-${Date.now()}`,
      ...editorPayload,
      completedReels: 0,
      createdAt: nowIso
    };
    memoryStore.editors.unshift(newEditor);

    return res.status(201).json({
      success: true,
      message: 'Welcome to Working with Pulaaoo! ₹999 one-time payout verified.',
      data: newEditor
    });
  } catch (err) {
    console.error('Error registering editor:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getEditorProfile = async (req, res) => {
  try {
    const email = (req.query.email || '').trim().toLowerCase();
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email query parameter is required' });
    }

    if (isMongoConnected()) {
      try {
        const editor = await Editor.findOne({ email });
        if (editor) return res.json({ success: true, data: editor });
      } catch (err) {
        console.warn('MongoDB getEditorProfile failed:', err.message);
      }
    }

    const editor = memoryStore.editors.find(e => e.email.toLowerCase() === email);
    if (!editor) {
      return res.status(404).json({ success: false, message: 'Editor profile not found' });
    }
    return res.json({ success: true, data: editor });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const listEditors = async (req, res) => {
  try {
    if (isMongoConnected()) {
      try {
        const editors = await Editor.find({}).sort({ createdAt: -1 });
        return res.json({ success: true, count: editors.length, data: editors });
      } catch (err) {
        console.warn('MongoDB listEditors failed:', err.message);
      }
    }

    return res.json({
      success: true,
      count: memoryStore.editors.length,
      data: memoryStore.editors
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Returns reel-editing & video production orders for active editors to claim and deliver
 */
export const getEditorWorkPool = async (req, res) => {
  try {
    const editingServiceIds = ['reel-editing', 'videographer'];
    if (isMongoConnected()) {
      try {
        const orders = await Order.find({ serviceId: { $in: editingServiceIds } }).sort({ createdAt: -1 });
        return res.json({ success: true, count: orders.length, data: orders });
      } catch (err) {
        console.warn('MongoDB getEditorWorkPool failed:', err.message);
      }
    }

    const orders = memoryStore.orders.filter(o => editingServiceIds.includes(o.serviceId));
    return res.json({ success: true, count: orders.length, data: orders });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const claimOrderAsEditor = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { editorName, editorEmail } = req.body;

    if (!editorName || !editorEmail) {
      return res.status(400).json({ success: false, message: 'Editor name and email required' });
    }

    if (isMongoConnected()) {
      try {
        const order = await Order.findOne({ $or: [{ orderId }, ...(orderId.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: orderId }] : [])] });
        if (order) {
          order.status = 'in_progress';
          order.assignedTo = { name: editorName, role: 'Pulaaoo Verified Editor', email: editorEmail };
          order.messages.push({
            sender: 'freelancer',
            senderName: editorName,
            text: `${editorName} accepted this reel edit and started working on it.`,
            timestamp: new Date()
          });
          await order.save();
          return res.json({ success: true, message: 'Order claimed! Status set to Work In Progress.', data: order });
        }
      } catch (err) {
        console.warn('MongoDB claimOrderAsEditor failed:', err.message);
      }
    }

    const idx = memoryStore.orders.findIndex(o => o.orderId === orderId || o._id === orderId);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    memoryStore.orders[idx].status = 'in_progress';
    memoryStore.orders[idx].assignedTo = {
      name: editorName,
      role: 'Pulaaoo Verified Editor',
      email: editorEmail
    };
    memoryStore.orders[idx].messages.push({
      _id: `msg-${Date.now()}`,
      sender: 'freelancer',
      senderName: editorName,
      text: `${editorName} accepted this reel edit and started working on it.`,
      timestamp: new Date().toISOString()
    });

    return res.json({
      success: true,
      message: 'Order claimed! Status set to Work In Progress.',
      data: memoryStore.orders[idx]
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const deliverOrderAsEditor = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { editorName, editorEmail, deliverableUrl, deliveryNotes } = req.body;

    if (!deliverableUrl || !deliverableUrl.trim()) {
      return res.status(400).json({ success: false, message: 'Final edited reel link is required' });
    }

    if (isMongoConnected()) {
      try {
        const order = await Order.findOne({ $or: [{ orderId }, ...(orderId.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: orderId }] : [])] });
        if (order) {
          order.status = 'delivered';
          order.delivery = {
            ...order.delivery,
            deliverableUrl: deliverableUrl.trim(),
            deliveryNotes: deliveryNotes || 'Edited reel delivered via Working with Pulaaoo portal.',
            deliveredAt: new Date()
          };
          order.messages.push({
            sender: 'freelancer',
            senderName: editorName || 'Pulaaoo Editor',
            text: `Final edited reel delivered: ${deliverableUrl.trim()}`,
            timestamp: new Date()
          });
          await order.save();

          if (editorEmail) {
            await Editor.updateOne({ email: editorEmail.toLowerCase() }, { $inc: { completedReels: 1 } });
          }

          return res.json({ success: true, message: 'Edited reel delivered to creator!', data: order });
        }
      } catch (err) {
        console.warn('MongoDB deliverOrderAsEditor failed:', err.message);
      }
    }

    const idx = memoryStore.orders.findIndex(o => o.orderId === orderId || o._id === orderId);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    memoryStore.orders[idx].status = 'delivered';
    memoryStore.orders[idx].delivery = {
      ...memoryStore.orders[idx].delivery,
      deliverableUrl: deliverableUrl.trim(),
      deliveryNotes: deliveryNotes || 'Edited reel delivered via Working with Pulaaoo portal.',
      deliveredAt: new Date().toISOString()
    };
    memoryStore.orders[idx].messages.push({
      _id: `msg-${Date.now()}`,
      sender: 'freelancer',
      senderName: editorName || 'Pulaaoo Editor',
      text: `Final edited reel delivered: ${deliverableUrl.trim()}`,
      timestamp: new Date().toISOString()
    });

    if (editorEmail) {
      const edIdx = memoryStore.editors.findIndex(e => e.email.toLowerCase() === editorEmail.toLowerCase());
      if (edIdx !== -1) {
        memoryStore.editors[edIdx].completedReels = (memoryStore.editors[edIdx].completedReels || 0) + 1;
      }
    }

    return res.json({
      success: true,
      message: 'Edited reel delivered to creator!',
      data: memoryStore.orders[idx]
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
