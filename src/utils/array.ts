import { logger } from './logger';

export const uniqueArray = (arr: any[]) => {
  try {
    return [...new Set(arr)];
  } catch (error) {
    logger.error('Error getting unique array', error);
    return arr;
  }
};

export const flattenArray = (arr: any[]) => {
  try {
    return arr.reduce((flat, toFlatten) => {
      return flat.concat(Array.isArray(toFlatten) ? flattenArray(toFlatten) : toFlatten);
    }, []);
  } catch (error) {
    logger.error('Error flattening array', error);
    return arr;
  }
};