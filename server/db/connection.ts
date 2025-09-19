import mongoose from 'mongoose';

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://janhavikhonde20:eNkK6kXXByULnzzx@cluster0.kfasvao.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

let isConnected = false;

export async function connectToDatabase() {
  if (isConnected && mongoose.connection.readyState === 1) {
    return mongoose.connection.db;
  }

  try {
    console.log("Connecting to MongoDB...");
    console.log("MongoDB URI:", MONGODB_URI.substring(0, 50) + "...");

    // Set mongoose options
    mongoose.set('strictQuery', false);

    // Close any existing connection
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }

    await mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
    });

    isConnected = true;
    console.log("Connected to MongoDB successfully");

    // Handle connection events
    mongoose.connection.on('error', (error) => {
      console.error('MongoDB connection error:', error);
      isConnected = false;
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
      isConnected = false;
    });

    mongoose.connection.on('connected', () => {
      console.log('MongoDB connected');
      isConnected = true;
    });

    return mongoose.connection.db;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    isConnected = false;

    // Don't throw error - let the app continue without database
    console.log("Continuing without database connection...");
    return null;
  }
}

export async function closeDatabaseConnection(): Promise<void> {
  if (isConnected) {
    await mongoose.disconnect();
    isConnected = false;
    console.log("MongoDB connection closed");
  }
}

export function getDatabase() {
  if (!isConnected || !mongoose.connection.db) {
    throw new Error("Database not connected. Call connectToDatabase() first.");
  }
  return mongoose.connection.db;
}
