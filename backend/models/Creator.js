import mongoose from 'mongoose';

const creatorSchema = new mongoose.Schema(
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
      lowercase: true
    },
    phone: {
      type: String,
      trim: true,
      default: ''
    },
    city: {
      type: String,
      default: 'Mumbai'
    },
    category: {
      type: String,
      enum: ['YouTuber', 'Instagrammer', 'Educator', 'Fitness & Health', 'Tech & Gaming', 'Fashion & Lifestyle', 'Local Business', 'Podcaster', 'Realtor', 'Other'],
      default: 'YouTuber'
    },
    handle: {
      type: String,
      default: ''
    },
    channelUrl: {
      type: String,
      default: ''
    },
    goals: {
      type: String,
      default: 'Scale views and save editing time'
    },
    bio: {
      type: String,
      default: ''
    },
    avatarUrl: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

creatorSchema.index({ email: 1 }, { unique: true });
creatorSchema.index({ createdAt: -1 });

export const Creator = mongoose.model('Creator', creatorSchema);
