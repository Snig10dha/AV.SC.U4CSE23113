import dotenv from 'dotenv';

dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  LOG_API_ENDPOINT: process.env.NEXT_PUBLIC_LOG_API_ENDPOINT || process.env.LOG_API_ENDPOINT || 'http://20.207.122.201/evaluation-service/logs',
  ACCESS_TOKEN: process.env.ACCESS_TOKEN || process.env.LOG_API_TOKEN || '',
  CLIENT_ID: process.env.CLIENT_ID || '',
  CLIENT_SECRET: process.env.CLIENT_SECRET || '',
};
