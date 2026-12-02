import dotenv from 'dotenv';

dotenv.config();

const parseClientUrls = (rawUrl) => {
  if (!rawUrl) {
    return ['http://localhost:5173'];
  }
  return rawUrl
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
};

export const env = {
  PORT: Number(process.env.PORT) || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGODB_URI: process.env.MONGODB_URI || '',
  JWT_SECRET: process.env.JWT_SECRET || '',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  CLIENT_URLS: parseClientUrls(process.env.CLIENT_URL),
  COOKIE_SAMESITE: process.env.COOKIE_SAMESITE || 'lax',
};
