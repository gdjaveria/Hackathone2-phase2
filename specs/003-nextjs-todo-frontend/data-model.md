# Data Model: Frontend Interface and API Client for Todo Full-Stack Web Application

## Overview
This document defines the data models used in the frontend application. These models correspond to the entities identified in the feature specification and represent the data structures used for UI state management and API communication.

## Entities

### User
Represents an authenticated user in the system.

**Fields**:
- `id`: string - Unique identifier for the user
- `email`: string - Email address used for authentication
- `name`: string (optional) - Display name for the user
- `createdAt`: Date - Timestamp when the user account was created
- `updatedAt`: Date - Timestamp when the user account was last updated

**Validation rules**:
- Email must be a valid email format
- Email must be unique across all users
- ID must be non-empty string

**State transitions**:
- Unauthenticated → Authenticated (on successful login/signup)
- Authenticated → Unauthenticated (on logout/expired session)

### Task
Represents a todo item in the system.

**Fields**:
- `id`: string - Unique identifier for the task
- `title`: string - Title of the task (required)
- `description`: string (optional) - Detailed description of the task
- `completed`: boolean - Whether the task has been completed
- `userId`: string - Reference to the user who owns this task
- `createdAt`: Date - Timestamp when the task was created
- `updatedAt`: Date - Timestamp when the task was last updated

**Validation rules**:
- Title must be non-empty string
- UserId must correspond to an existing user
- ID must be non-empty string
- Completed must be a boolean value

**State transitions**:
- Pending → Completed (when task is marked as done)
- Completed → Pending (when task is marked as undone)

### Authentication Token
Represents a JWT token used for authenticating API requests and maintaining user sessions.

**Fields**:
- `accessToken`: string - The JWT access token
- `refreshToken`: string (optional) - The JWT refresh token
- `expiresAt`: Date - Expiration timestamp for the token
- `tokenType`: string - Type of token (usually "Bearer")

**Validation rules**:
- AccessToken must be a valid JWT format
- ExpiresAt must be a future date
- TokenType must be non-empty string

**State transitions**:
- Valid → Expired (when token reaches expiration time)
- Expired → Refreshed (when token is refreshed)
- Active → Inactive (on logout)

## Relationships

### User → Task
- One-to-many relationship
- A user can have many tasks
- Tasks are scoped to the user who created them
- Enforced by the `userId` field in the Task entity

### User → Authentication Token
- One-to-one relationship (for active session)
- Each active user session has one authentication token
- Token is tied to the specific user's identity

## UI State Models

### TaskFormData
Represents the data structure for task creation/editing forms.

**Fields**:
- `title`: string - Title of the task
- `description`: string - Description of the task
- `completed`: boolean - Completion status

**Validation rules**:
- Title must be non-empty
- Title length must be within acceptable limits

### AuthFormData
Represents the data structure for authentication forms.

**Fields**:
- `email`: string - User's email address
- `password`: string - User's password
- `confirmPassword`: string (for signup only) - Confirmation of password

**Validation rules**:
- Email must be valid format
- Password must meet minimum strength requirements
- ConfirmPassword must match password (for signup)

## API Response Models

### ApiResponse<T>
Generic model for API responses.

**Fields**:
- `data`: T (optional) - The response data payload
- `success`: boolean - Whether the request was successful
- `message`: string (optional) - Human-readable message about the result
- `errors`: Array<string> (optional) - List of error messages if request failed

### PaginatedResponse<T>
Model for paginated API responses.

**Fields**:
- `data`: Array<T> - The array of items in the response
- `total`: number - Total number of items available
- `page`: number - Current page number
- `limit`: number - Number of items per page
- `hasMore`: boolean - Whether more pages are available