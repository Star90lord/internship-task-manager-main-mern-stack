import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
const MAX_RETRIES = 3;
const RETRY_DELAY = 2000; // 2 seconds

// MongoDB Connection with Retry Logic
const connectMongo = async (attempt = 1) => {
  if (!MONGO_URI) {
    console.warn('⚠ MONGO_URI environment variable is not set. Tasks will not be persisted.');
    return null;
  }

  try {
    // Set DNS servers for better resolution
    dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

    console.log(`Attempting MongoDB connection (Attempt ${attempt}/${MAX_RETRIES})...`);

    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
      retryWrites: true,
      w: 'majority',
    });

    console.log('✓ MongoDB Connected Successfully');
    return mongoose.connection;
  } catch (error) {
    console.error(`✗ MongoDB Connection Error (Attempt ${attempt}/${MAX_RETRIES}):`, error.message);
    
    if (attempt < MAX_RETRIES) {
      console.log(`⏳ Retrying in ${RETRY_DELAY}ms...`);
      await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
      return connectMongo(attempt + 1);
    }
    
    console.warn('⚠ MongoDB connection failed after retries. Continuing without MongoDB.');
    console.warn('   Tasks feature will be limited. Please check your MongoDB connection.');
    return null;
  }
};

// Handle connection events
mongoose.connection.on('connected', () => {
  console.log('✓ Mongoose connected to MongoDB');
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠ Mongoose disconnected from MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('✗ Mongoose connection error:', err.message);
});

process.on('SIGINT', async () => {
  try {
    await mongoose.connection.close();
    console.log('✓ Mongoose connection closed due to process termination');
  } catch (err) {
    console.error('Error closing MongoDB connection:', err);
  }
  process.exit(0);
});

export default connectMongo;