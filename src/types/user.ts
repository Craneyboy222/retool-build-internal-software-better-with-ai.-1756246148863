/* User types */

/**
 * Represents a User in the system.
 */
export interface User {
  id: string;
  username: string;
  email: string;
  role: Role;
  connections: Connection[];
}

/**
 * Represents a User Role.
 */
export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

/**
 * Represents a User Permission.
 */
export interface Permission {
  id: string;
  name: string;
  description: string;
}