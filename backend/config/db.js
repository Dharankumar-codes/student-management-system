import mongoose from 'mongoose';
import { env } from './env.js';

// Cache the Mongoose connection across serverless invocations (e.g., Vercel)
// to avoid opening a new connection pool on every request.
let cached = globalThis._mongooseCache;

if (!cached) {
  cached = { conn: null, promise: null };
  globalThis._mongooseCache = cached;
}

export const connectDB = async () => {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!env.MONGODB_URI) {
    throw new Error(
      'MONGODB_URI is not configured. Add it to backend/.env or your deployment environment variables.'
    );
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(env.MONGODB_URI, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 10000,
      })
      .then((mongooseInstance) => mongooseInstance)
      .catch((error) => {
        cached.promise = null;
        throw error;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};
