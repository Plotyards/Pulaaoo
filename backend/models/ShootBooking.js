import mongoose from 'mongoose';

const shootBookingSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
      enum: ['mumbai', 'delhi', 'bangalore', 'hyderabad', 'goa', 'dubai'],
      default: 'mumbai'
    },
    shootType: {
      type: String,
      required: true,
      enum: ['cinematic', 'podcast', 'brand', 'vlog'],
      default: 'cinematic'
    },
    days: {
      type: Number,
      required: true,
      min: 1,
      max: 30,
      default: 1
    },
    gearAddons: [
      {
        id: String,
        name: String,
        pricePerDay: Number
      }
    ],
    estimatedCost: {
      type: Number,
      required: true
    },
    crewDetails: {
      type: String,
      default: ''
    },
    clientName: {
      type: String,
      trim: true,
      default: ''
    },
    clientHandle: {
      type: String,
      trim: true,
      default: ''
    },
    clientPhone: {
      type: String,
      trim: true,
      default: ''
    },
    status: {
      type: String,
      enum: ['reserved', 'confirmed', 'completed', 'cancelled'],
      default: 'reserved'
    },
    notes: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

export const ShootBooking = mongoose.model('ShootBooking', shootBookingSchema);
