import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Connect to MongoDB Atlas
 */
export const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.warn("⚠️ WARNING: MONGODB_URI is undefined.");
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};
