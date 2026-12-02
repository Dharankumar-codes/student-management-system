import dns from 'node:dns';
import mongoose from 'mongoose';
import { env } from './env.js';

// Cache the Mongoose connection across serverless invocations (e.g., Vercel)
// to avoid opening a new connection pool on every request.
let cached = globalThis._mongooseCache;

if (!cached) {
  cached = { conn: null, promise: null };
  globalThis._mongooseCache = cached;
}

const connectWithDnsFallback = async (uri, options) => {
  try {
    return await mongoose.connect(uri, options);
  } catch (error) {
    const isSrvDnsError =
      uri.startsWith('mongodb+srv://') &&
      (error.code === 'ECONNREFUSED' ||
        error.message?.includes('querySrv ECONNREFUSED') ||
        error.message?.includes('querySrv ESERVFAIL'));

    if (!isSrvDnsError) {
      throw error;
    }

    // Some Windows/ISP DNS resolvers refuse _mongodb._tcp SRV lookups in Node's c-ares.
    dns.setServers(['8.8.8.8', '1.1.1.1']);
    return mongoose.connect(uri, options);
  }
};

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
    cached.promise = connectWithDnsFallback(env.MONGODB_URI, {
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
