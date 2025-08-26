export const EventConfig = {
  maxListeners: 10, // Maximum number of listeners per event
  defaultTimeout: 10000, // Default timeout for event listeners in milliseconds
  logging: true, // Enable logging of event dispatches
  errorHandling: {
    retryOnFailure: true, // Retry event processing on failure
    maxRetryAttempts: 3 // Maximum retry attempts
  }
};