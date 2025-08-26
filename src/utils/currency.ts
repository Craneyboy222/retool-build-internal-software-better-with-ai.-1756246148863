import { logger } from './logger';

export const formatCurrency = (amount: number, currency: string = 'USD') => {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  } catch (error) {
    logger.error('Error formatting currency', error);
    return '$0.00';
  }
};

export const parseCurrency = (currencyString: string) => {
  try {
    return parseFloat(currencyString.replace(/[^0-9.-]+/g, ''));
  } catch (error) {
    logger.error('Error parsing currency', error);
    return 0;
  }
};