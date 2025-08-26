import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/enterpriseapp';