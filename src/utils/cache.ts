import NodeCache from 'node-cache';
import { logger } from './logger';

const cache = new NodeCache({ stdTTL: 100, checkperiod: 120 });

export const setCache = (key: string, value: any) => {
  try {
    cache.set(key, value);
    logger.info(`Cache set for key: ${key}`);
  } catch (error) {
    logger.error(`Error setting cache for key: ${key}`, error);
  }
};

export const getCache = (key: string) => {
  try {
    return cache.get(key);
  } catch (error) {
    logger.error(`Error getting cache for key: ${key}`, error);
    return null;
  }
};

export const deleteCache = (key: string) => {
  try {
    cache.del(key);
    logger.info(`Cache deleted for key: ${key}`);
  } catch (error) {
    logger.error(`Error deleting cache for key: ${key}`, error);
  }
};