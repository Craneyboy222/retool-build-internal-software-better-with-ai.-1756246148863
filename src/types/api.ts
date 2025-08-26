/* API types */

/**
 * Represents a standard API response.
 */
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

/**
 * Represents the data returned from the projects API.
 */
export interface Project {
  id: string;
  name: string;
  components: Component[];
  logs: Log[];
}

/**
 * Represents a Component in a Project.
 */
export interface Component {
  id: string;
  type: string;
  properties: Record<string, any>;
}

/**
 * Represents a Log entry for a Project.
 */
export interface Log {
  id: string;
  timestamp: string;
  message: string;
}