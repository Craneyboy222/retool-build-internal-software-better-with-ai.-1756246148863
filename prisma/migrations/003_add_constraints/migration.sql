/* Constraints migration */

ALTER TABLE Permissions
ADD CONSTRAINT unique_role_action_resource UNIQUE (role_id, action, resource);

ALTER TABLE Projects
ADD CONSTRAINT unique_user_project_name UNIQUE (user_id, name);

ALTER TABLE Connections
ADD CONSTRAINT unique_user_connection_name UNIQUE (user_id, name);

ALTER TABLE Components
ADD CONSTRAINT unique_project_component_type UNIQUE (project_id, type);