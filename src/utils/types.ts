export type User = {
  id: number;
  username: string;
  email: string;
  role: string;
};

export type Project = {
  id: number;
  name: string;
  ownerId: number;
};

export type Component = {
  id: number;
  projectId: number;
  type: string;
};