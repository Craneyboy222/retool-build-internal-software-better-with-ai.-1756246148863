/* Common types */

/**
 * Represents a generic dictionary object.
 */
export interface Dictionary<T> {
  [key: string]: T;
}

/**
 * Represents pagination information.
 */
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
}