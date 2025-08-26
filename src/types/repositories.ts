import { QueryResult } from './database';
import { User, Project, Component, Role, Permission, Log } from './models';

export interface UserRepository {
  findById(id: number): Promise<QueryResult<User>>;
  findAll(): Promise<QueryResult<User>>;
}

export interface ProjectRepository {
  findByUserId(userId: number): Promise<QueryResult<Project>>;
  findById(id: number): Promise<QueryResult<Project>>;
}

export interface ComponentRepository {
  findByProjectId(projectId: number): Promise<QueryResult<Component>>;
}

export interface RoleRepository {
  findAll(): Promise<QueryResult<Role>>;
}

export interface PermissionRepository {
  findByRoleId(roleId: number): Promise<QueryResult<Permission>>;
}

export interface LogRepository {
  findByProjectId(projectId: number): Promise<QueryResult<Log>>;
}
