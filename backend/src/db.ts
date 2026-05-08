import mongoose from 'mongoose';

const MONGODB_URL = process.env.MONGODB_URL || 'mongodb://localhost:27017/crypto_platform';

export async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URL);
    console.log('MongoDB connected:', MONGODB_URL);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}

export default mongoose;
