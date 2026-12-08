import mongoose from 'mongoose';

let isDbConnected = false;

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pulaaoo';
  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2500,
      maxPoolSize: 100,
      minPoolSize: 10,
      socketTimeoutMS: 45000
    });
    isDbConnected = true;
    console.log(`✅ MongoDB Connected successfully: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isDbConnected = false;
    console.warn(`⚠️ MongoDB connection not available at ${mongoUri}`);
    console.warn(`ℹ️ Application is running with in-memory fallback state so all API endpoints, bookings, and calculations will work seamlessly.`);
    console.warn(`💡 To connect to real MongoDB, start your local mongod or set MONGO_URI in backend/.env to your MongoDB Atlas cluster URI.`);
    return false;
  }
};

export const isMongoConnected = () => isDbConnected;

export const getDbStatus = () => ({
  connected: isDbConnected,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pulaaoo'
});
