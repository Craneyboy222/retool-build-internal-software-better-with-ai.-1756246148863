/* Validation types */

/**
 * Represents a validation error.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents the result of a validation operation.
 */
export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}