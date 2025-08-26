# API Endpoints Documentation

## Projects

### Create a Project
- **Endpoint**: `POST /api/projects`
- **Description**: Creates a new project.
- **Request Body**: Expects a JSON object with the project's details.
- **Response**: Returns the created project.
- **Errors**: Returns 400 if the request body is invalid.

### Get a Project
- **Endpoint**: `GET /api/projects/:id`
- **Description**: Retrieves a project by its ID.
- **Response**: Returns the project details.
- **Errors**: Returns 404 if the project is not found.

### Update a Project
- **Endpoint**: `PUT /api/projects/:id`
- **Description**: Updates an existing project by its ID.
- **Request Body**: Expects a JSON object with updated project details.
- **Response**: Returns the updated project.
- **Errors**: Returns 400 if the request body is invalid, 404 if the project is not found.

### Delete a Project
- **Endpoint**: `DELETE /api/projects/:id`
- **Description**: Deletes a project by its ID.
- **Response**: No content on success.
- **Errors**: Returns 404 if the project is not found.

## Authentication

### Login
- **Endpoint**: `POST /api/auth/login`
- **Description**: Authenticates a user and returns a JWT token.
- **Request Body**: Expects username and password.
- **Response**: Returns a JWT token.
- **Errors**: Returns 401 if authentication fails.

### Logout
- **Endpoint**: `POST /api/auth/logout`
- **Description**: Logs out the user.
- **Response**: Returns a confirmation message.
