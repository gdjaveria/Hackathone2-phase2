# API Contract: Frontend-Backend Interface for Todo Application

## Overview
This document specifies the API contract between the Next.js frontend and the backend API. It defines the endpoints the frontend will consume to implement the required functionality.

## Base URL
```
http://localhost:8000/api  # Default for local development
```
*Note: This should be configurable via NEXT_PUBLIC_API_BASE_URL environment variable*

## Authentication
All endpoints except authentication endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer {jwt_token}
```

## API Endpoints

### Authentication Endpoints

#### POST /auth/register
Register a new user account.

**Request Body**:
```json
{
  "email": "string",
  "password": "string"
}
```

**Responses**:
- `201 Created`: User successfully registered
  ```json
  {
    "success": true,
    "data": {
      "user": {
        "id": "string",
        "email": "string"
      },
      "token": "jwt_token"
    }
  }
  ```
- `400 Bad Request`: Invalid input data
- `409 Conflict`: User with email already exists

#### POST /auth/login
Authenticate a user and return a JWT token.

**Request Body**:
```json
{
  "email": "string",
  "password": "string"
}
```

**Responses**:
- `200 OK`: Authentication successful
  ```json
  {
    "success": true,
    "data": {
      "user": {
        "id": "string",
        "email": "string"
      },
      "token": "jwt_token"
    }
  }
  ```
- `400 Bad Request`: Invalid input data
- `401 Unauthorized`: Invalid credentials

#### POST /auth/logout
Logout the current user (invalidate session).

**Headers**:
```
Authorization: Bearer {jwt_token}
```

**Responses**:
- `200 OK`: Logout successful
  ```json
  {
    "success": true,
    "message": "Logged out successfully"
  }
  ```

### Task Management Endpoints

#### GET /tasks
Retrieve all tasks for the authenticated user.

**Headers**:
```
Authorization: Bearer {jwt_token}
```

**Query Parameters**:
- `completed` (optional): Filter by completion status (true/false)
- `limit` (optional): Number of tasks to return
- `offset` (optional): Number of tasks to skip (for pagination)

**Responses**:
- `200 OK`: Tasks retrieved successfully
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "string",
        "title": "string",
        "description": "string",
        "completed": false,
        "userId": "string",
        "createdAt": "timestamp",
        "updatedAt": "timestamp"
      }
    ],
    "pagination": {
      "total": 10,
      "limit": 10,
      "offset": 0,
      "hasMore": false
    }
  }
  ```
- `401 Unauthorized`: Invalid or missing token

#### POST /tasks
Create a new task for the authenticated user.

**Headers**:
```
Authorization: Bearer {jwt_token}
```

**Request Body**:
```json
{
  "title": "string",
  "description": "string"
}
```

**Responses**:
- `201 Created`: Task created successfully
  ```json
  {
    "success": true,
    "data": {
      "id": "string",
      "title": "string",
      "description": "string",
      "completed": false,
      "userId": "string",
      "createdAt": "timestamp",
      "updatedAt": "timestamp"
    }
  }
  ```
- `400 Bad Request`: Invalid input data
- `401 Unauthorized`: Invalid or missing token

#### GET /tasks/{taskId}
Retrieve a specific task by ID.

**Headers**:
```
Authorization: Bearer {jwt_token}
```

**Parameters**:
- `taskId`: ID of the task to retrieve

**Responses**:
- `200 OK`: Task retrieved successfully
  ```json
  {
    "success": true,
    "data": {
      "id": "string",
      "title": "string",
      "description": "string",
      "completed": false,
      "userId": "string",
      "createdAt": "timestamp",
      "updatedAt": "timestamp"
    }
  }
  ```
- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: Task does not exist or does not belong to user

#### PUT /tasks/{taskId}
Update an existing task.

**Headers**:
```
Authorization: Bearer {jwt_token}
```

**Parameters**:
- `taskId`: ID of the task to update

**Request Body**:
```json
{
  "title": "string",
  "description": "string",
  "completed": "boolean"
}
```

**Responses**:
- `200 OK`: Task updated successfully
  ```json
  {
    "success": true,
    "data": {
      "id": "string",
      "title": "string",
      "description": "string",
      "completed": "boolean",
      "userId": "string",
      "createdAt": "timestamp",
      "updatedAt": "timestamp"
    }
  }
  ```
- `400 Bad Request`: Invalid input data
- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: Task does not exist or does not belong to user

#### PATCH /tasks/{taskId}/toggle
Toggle the completion status of a task.

**Headers**:
```
Authorization: Bearer {jwt_token}
```

**Parameters**:
- `taskId`: ID of the task to toggle

**Responses**:
- `200 OK`: Task toggled successfully
  ```json
  {
    "success": true,
    "data": {
      "id": "string",
      "title": "string",
      "description": "string",
      "completed": "boolean",
      "userId": "string",
      "createdAt": "timestamp",
      "updatedAt": "timestamp"
    }
  }
  ```
- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: Task does not exist or does not belong to user

#### DELETE /tasks/{taskId}
Delete a specific task.

**Headers**:
```
Authorization: Bearer {jwt_token}
```

**Parameters**:
- `taskId`: ID of the task to delete

**Responses**:
- `200 OK`: Task deleted successfully
  ```json
  {
    "success": true,
    "message": "Task deleted successfully"
  }
  ```
- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: Task does not exist or does not belong to user

## Error Response Format
All error responses follow this format:
```json
{
  "success": false,
  "message": "Human-readable error message",
  "error_code": "ERROR_CODE_STRING"
}
```

## Authentication Token Handling
- Tokens should be stored securely (preferably in httpOnly cookies, or in memory if needed client-side)
- Tokens must be included in the Authorization header for all protected endpoints
- Frontend should handle token expiration and redirect to login page
- Frontend should intercept 401 responses and trigger logout flow