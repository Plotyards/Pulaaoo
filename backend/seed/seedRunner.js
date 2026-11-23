import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { Talent } from '../models/Talent.js';
import { CaseStudy } from '../models/CaseStudy.js';
import { Booking } from '../models/Booking.js';
import { initialTalents, initialCaseStudies, memoryStore } from '../store/memoryStore.js';

const seed = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pulaaoo';
  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for seeding...');

    await Talent.deleteMany({});
    await Talent.insertMany(initialTalents.map(({ _id, ...rest }) => rest));
    console.log(`✅ Seeded ${initialTalents.length} SMM talents`);

    await CaseStudy.deleteMany({});
    await CaseStudy.insertMany(initialCaseStudies.map(({ _id, ...rest }) => rest));
    console.log(`✅ Seeded ${initialCaseStudies.length} case studies`);

    const existingBookings = await Booking.countDocuments();
    if (existingBookings === 0) {
      await Booking.insertMany(memoryStore.bookings.map(({ _id, ...rest }) => rest));
      console.log(`✅ Seeded demo booking leads`);
    }

    console.log('🌱 Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seed();
