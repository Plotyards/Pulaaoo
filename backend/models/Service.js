import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    serviceId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    title: {
      type: String,
      required: true
    },
    tagline: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: 'video'
    },
    price: {
      type: Number,
      required: true
    },
    pricingType: {
      type: String,
      enum: ['per_unit', 'one_time_lifetime', 'starting_at', 'custom_quote'],
      default: 'per_unit'
    },
    pricingNote: {
      type: String,
      default: ''
    },
    turnaround: {
      type: String,
      default: '48 Hours'
    },
    revisions: {
      type: String,
      default: '2 Free Revisions'
    },
    deliverables: [
      {
        type: String
      }
    ],
    inputsRequired: [
      {
        type: String
      }
    ],
    faqs: [
      {
        q: String,
        a: String
      }
    ],
    badge: {
      type: String,
      default: ''
    },
    isPopular: {
      type: Boolean,
      default: false
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

export const Service = mongoose.model('Service', serviceSchema);
