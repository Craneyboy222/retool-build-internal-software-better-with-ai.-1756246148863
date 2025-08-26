/* Indexes migration */

CREATE INDEX idx_users_username ON Users(username);
CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_projects_user_id ON Projects(user_id);
CREATE INDEX idx_connections_user_id ON Connections(user_id);
CREATE INDEX idx_components_project_id ON Components(project_id);
CREATE INDEX idx_permissions_role_id ON Permissions(role_id);
CREATE INDEX idx_logs_project_id ON Logs(project_id);