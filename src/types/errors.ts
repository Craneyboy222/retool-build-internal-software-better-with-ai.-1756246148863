/* Error types */

/**
 * Represents a standard error response.
 */
export interface ErrorResponse {
  code: string;
  message: string;
  details?: string;
}

/**
 * Represents an error that occurs during an API call.
 */
export interface ApiError extends ErrorResponse {
  status: number;
}