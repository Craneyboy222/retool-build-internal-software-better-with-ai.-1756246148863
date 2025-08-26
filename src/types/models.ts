export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Project {
  id: number;
  name: string;
  userId: number;
}

export interface Component {
  id: number;
  name: string;
  projectId: number;
}

export interface Role {
  id: number;
  name: string;
}

export interface Permission {
  id: number;
  name: string;
  roleId: number;
}

export interface Log {
  id: number;
  projectId: number;
  message: string;
}
