/* Configuration */

import dotenv from 'dotenv';

dotenv.config();

export const getConfig = (key: string, defaultValue: any = null): any => {
  return process.env[key] || defaultValue;
};

export const isProduction = (): boolean => {
  return process.env.NODE_ENV === 'production';
};

export const isDevelopment = (): boolean => {
  return process.env.NODE_ENV === 'development';
};