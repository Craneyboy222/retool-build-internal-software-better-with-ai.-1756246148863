import { logger } from './logger';

export const capitalize = (str: string) => {
  try {
    return str.charAt(0).toUpperCase() + str.slice(1);
  } catch (error) {
    logger.error('Error capitalizing string', error);
    return str;
  }
};

export const snakeToCamel = (str: string) => {
  try {
    return str.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
  } catch (error) {
    logger.error('Error converting snake to camel case', error);
    return str;
  }
};