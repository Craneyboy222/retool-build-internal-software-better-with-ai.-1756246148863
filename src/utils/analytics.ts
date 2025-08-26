/* Analytics utilities */

import { logError } from './logging';

export const trackEvent = (eventName: string, data: Record<string, any>): void => {
  try {
    // Assume analytics service is initialized
    console.log(`Tracking event: ${eventName}`, data);
    // analyticsService.track(eventName, data);
  } catch (error) {
    logError('Analytics tracking failed', error);
  }
};

export const logError = (message: string, error: any): void => {
  console.error(message, error);
  // Here you can integrate with a logging service like Sentry or Loggly
};