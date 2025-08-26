export const FormConfig = {
  validation: {
    username: {
      minLength: 3,
      maxLength: 20,
      pattern: /^[a-zA-Z0-9_-]+$/
    },
    email: {
      pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/
    },
    password: {
      minLength: 8,
      requireNumbers: true,
      requireSpecialChars: true
    }
  },
  submission: {
    retryAttempts: 3, // Number of times to retry on failure
    timeout: 5000 // Timeout in milliseconds
  }
};