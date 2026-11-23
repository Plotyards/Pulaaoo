import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Creator name or alias is required'],
      trim: true
    },
    handle: {
      type: String,
      required: [true, 'Social media handle or channel URL is required'],
      trim: true
    },
    service: {
      type: String,
      required: true,
      enum: ['all', 'editing', 'shoot', 'smm', 'free-sample'],
      default: 'all'
    },
    followerBracket: {
      type: String,
      enum: ['launch', 'mid', 'high', 'vip'],
      default: 'mid'
    },
    message: {
      type: String,
      trim: true,
      default: ''
    },
    phone: {
      type: String,
      trim: true,
      default: ''
    },
    email: {
      type: String,
      trim: true,
      default: ''
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'in_progress', 'completed', 'archived'],
      default: 'new'
    },
    estimatedBudget: {
      type: Number,
      default: 0
    },
    source: {
      type: String,
      default: 'web_modal'
    }
  },
  {
    timestamps: true
  }
);

export const Booking = mongoose.model('Booking', bookingSchema);
