import moment from 'moment';
import { logger } from './logger';

export const formatDate = (date: Date, format: string = 'YYYY-MM-DD') => {
  try {
    return moment(date).format(format);
  } catch (error) {
    logger.error('Error formatting date', error);
    return '';
  }
};

export const parseDate = (dateString: string, format: string = 'YYYY-MM-DD') => {
  try {
    return moment(dateString, format).toDate();
  } catch (error) {
    logger.error('Error parsing date', error);
    return new Date();
  }
};