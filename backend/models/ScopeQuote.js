import mongoose from 'mongoose';

const scopeQuoteSchema = new mongoose.Schema(
  {
    reels: {
      type: Number,
      required: true,
      default: 12
    },
    longForm: {
      type: Number,
      required: true,
      default: 2
    },
    shoots: {
      type: Number,
      required: true,
      default: 1
    },
    smmTier: {
      type: String,
      enum: ['none', 'half', 'dedicated', 'growth-lead'],
      default: 'dedicated'
    },
    totalInr: {
      type: Number,
      required: true
    },
    totalUsd: {
      type: Number,
      required: true
    },
    viewsCapacity: {
      type: String,
      default: ''
    },
    sla: {
      type: String,
      default: ''
    },
    clientName: {
      type: String,
      default: ''
    },
    clientHandle: {
      type: String,
      default: ''
    },
    phone: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['saved', 'contacted', 'closed'],
      default: 'saved'
    }
  },
  {
    timestamps: true
  }
);

export const ScopeQuote = mongoose.model('ScopeQuote', scopeQuoteSchema);
