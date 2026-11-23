import mongoose from 'mongoose';

const talentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    initials: {
      type: String,
      required: true,
      uppercase: true,
      maxlength: 3
    },
    role: {
      type: String,
      required: true
    },
    categories: [
      {
        type: String,
        enum: ['tech', 'lifestyle', 'finance', 'all']
      }
    ],
    badge: {
      type: String,
      default: 'TOP 1% VETTED'
    },
    bio: {
      type: String,
      required: true
    },
    stats: {
      metric1Value: { type: String, default: '4.2x' },
      metric1Label: { type: String, default: 'Avg Follower Growth' },
      metric2Value: { type: String, default: '₹18L+' },
      metric2Label: { type: String, default: 'Deals Closed' }
    },
    deliverables: [
      {
        type: String
      }
    ],
    availableSlots: {
      type: Number,
      default: 1
    },
    featured: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

export const Talent = mongoose.model('Talent', talentSchema);
