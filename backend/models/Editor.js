import mongoose from 'mongoose';

const editorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true
    },
    phone: {
      type: String,
      trim: true,
      default: ''
    },
    city: {
      type: String,
      default: 'Delhi NCR'
    },
    role: {
      type: String,
      default: 'editor'
    },
    roleLabel: {
      type: String,
      default: 'Video Editor'
    },
    skills: {
      type: [String],
      default: ['Reel Editing', 'Color Grading', 'Motion Graphics']
    },
    software: {
      type: [String],
      default: ['Premiere Pro', 'After Effects']
    },
    portfolioUrl: {
      type: String,
      default: ''
    },
    experience: {
      type: String,
      default: '1-2 Years'
    },
    bio: {
      type: String,
      default: ''
    },
    onboardingFeePaid: {
      type: Boolean,
      default: false
    },
    onboardingAmount: {
      type: Number,
      default: 999
    },
    paymentMethod: {
      type: String,
      default: 'UPI'
    },
    transactionId: {
      type: String,
      default: ''
    },
    paidAt: {
      type: Date
    },
    status: {
      type: String,
      enum: ['pending_payment', 'active'],
      default: 'pending_payment'
    },
    completedReels: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

editorSchema.index({ createdAt: -1 });

export const Editor = mongoose.model('Editor', editorSchema);
