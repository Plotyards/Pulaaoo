import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: String,
      enum: ['creator', 'admin', 'freelancer', 'system'],
      default: 'creator'
    },
    senderName: {
      type: String,
      default: 'Creator'
    },
    text: {
      type: String,
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  { _id: true }
);

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true
    },
    creatorId: {
      type: String,
      default: ''
    },
    creatorName: {
      type: String,
      required: true
    },
    creatorEmail: {
      type: String,
      required: true
    },
    creatorPhone: {
      type: String,
      default: ''
    },
    creatorHandle: {
      type: String,
      default: ''
    },
    serviceId: {
      type: String,
      required: true
    },
    serviceTitle: {
      type: String,
      required: true
    },
    // Order Lifecycle as per Brief Slide 8:
    // Payment pending -> Order confirmed -> Brief received -> Work in progress -> Review / clarification -> Delivered -> Completed
    status: {
      type: String,
      enum: [
        'payment_pending',
        'order_confirmed',
        'brief_received',
        'in_progress',
        'review_clarification',
        'delivered',
        'completed',
        'cancelled'
      ],
      default: 'order_confirmed'
    },
    pricing: {
      baseAmount: { type: Number, required: true },
      discountAmount: { type: Number, default: 0 },
      taxAmount: { type: Number, default: 0 },
      totalAmount: { type: Number, required: true },
      currency: { type: String, default: 'INR' },
      isLifetime: { type: Boolean, default: false },
      paymentMethod: { type: String, default: 'UPI' },
      paymentStatus: { type: String, default: 'paid' },
      transactionId: { type: String, default: '' },
      razorpayOrderId: { type: String, default: '' },
      razorpayPaymentId: { type: String, default: '' },
      couponCode: { type: String, default: '' }
    },
    brief: {
      goal: { type: String, default: '' },
      footageUrl: { type: String, default: '' },
      socialLink: { type: String, default: '' },
      instructions: { type: String, default: '' },
      targetAudience: { type: String, default: '' },
      referenceLinks: { type: String, default: '' },
      deliveryTiming: { type: String, default: '' },
      shootLocation: { type: String, default: '' },
      shootDate: { type: String, default: '' }
    },
    delivery: {
      expectedDate: { type: Date },
      deliverableUrl: { type: String, default: '' },
      deliveryNotes: { type: String, default: '' },
      deliveredAt: { type: Date }
    },
    assignedTo: {
      name: { type: String, default: 'Pulaaoo In-House Production' },
      role: { type: String, default: 'Operations Lead' },
      email: { type: String, default: 'ops@pulaaoo.in' }
    },
    clarificationNeeded: {
      type: Boolean,
      default: false
    },
    messages: [messageSchema],
    review: {
      rating: { type: Number, min: 1, max: 5 },
      comment: { type: String, default: '' },
      reviewedAt: { type: Date }
    }
  },
  {
    timestamps: true
  }
);

orderSchema.index({ creatorEmail: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ creatorId: 1 });

export const Order = mongoose.model('Order', orderSchema);
