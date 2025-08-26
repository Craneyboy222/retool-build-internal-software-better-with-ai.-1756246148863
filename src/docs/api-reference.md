# API Reference

## Authentication

### POST /api/auth/login
- **Description**: Authenticates a user and returns a JWT token.
- **Parameters**: 
  - `username` (string, required)
  - `password` (string, required)
- **Response**: JSON object containing the JWT token.

### POST /api/auth/logout
- **Description**: Logs out the user.
- **Response**: Confirmation message.

## Projects

### POST /api/projects
- **Description**: Creates a new project.
- **Request Body**: 
  - `name` (string, required)
  - `description` (string)
- **Response**: JSON object of the created project.

### GET /api/projects/:id
- **Description**: Retrieves a project by ID.
- **Response**: JSON object of the project.

### PUT /api/projects/:id
- **Description**: Updates a project by ID.
- **Request Body**: 
  - `name` (string)
  - `description` (string)
- **Response**: JSON object of the updated project.

### DELETE /api/projects/:id
- **Description**: Deletes a project by ID.
- **Response**: No content.

## Error Handling
- All endpoints return appropriate HTTP status codes.
- 400 for bad requests, 401 for unauthorized, 404 for not found, 500 for internal server errors.

## Logging
- All API requests and responses are logged for auditing purposes.
- Logs include timestamps, request details, and response status.
