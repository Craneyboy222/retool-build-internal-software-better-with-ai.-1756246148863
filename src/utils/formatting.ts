import { logger } from './logger';

export const formatJSON = (data: any) => {
  try {
    return JSON.stringify(data, null, 2);
  } catch (error) {
    logger.error('Error formatting JSON', error);
    return '';
  }
};

export const formatNumber = (num: number, decimals: number = 2) => {
  try {
    return num.toFixed(decimals);
  } catch (error) {
    logger.error('Error formatting number', error);
    return '0.00';
  }
};