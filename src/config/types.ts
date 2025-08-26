export interface User {
  id: string;
  username: string;
  email: string;
  role: Role;
}

export interface Project {
  id: string;
  name: string;
  ownerId: string;
}

export enum Role {
  Admin = 'Admin',
  User = 'User',
  Guest = 'Guest'
}

// Add more type definitions as needed.