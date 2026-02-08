# Data Model: Authentication and Security Integration

## JWT Token Entity

### Claims Structure
- **sub** (Subject)
  - User identifier (user_id)
  - Required field for user identification
  - Used to match against URL path parameters

- **exp** (Expiration Time)
  - Unix timestamp for token expiration
  - Required field for security
  - Used to validate token validity

- **iat** (Issued At)
  - Unix timestamp when token was issued
  - Required field for tracking token age
  - Used for security auditing

- **jti** (JWT ID)
  - Unique identifier for the token
  - Optional field for token revocation tracking
  - Helps prevent replay attacks

- **email** (Email Address)
  - User's email address
  - Optional field for additional identification
  - Used for debugging and user recognition

### Validation Rules
- exp claim must be in the future (token not expired)
- iat claim should be within reasonable timeframe
- sub claim must correspond to a valid user in the system
- All required claims must be present

## User Identity Entity

### Fields
- **user_id** (Integer)
  - Unique identifier for the authenticated user
  - Extracted from JWT sub claim
  - Required for data access validation

- **email** (String)
  - Email address of the authenticated user
  - Extracted from JWT email claim
  - Optional field for user identification

- **is_authenticated** (Boolean)
  - Flag indicating if the user is successfully authenticated
  - Determined by successful JWT validation
  - Required field for access control

### Relationships
- **Tasks** (One-to-Many)
  - Each authenticated user can own multiple tasks
  - Tasks are filtered by user_id for data isolation

### Validation Rules
- user_id must be a positive integer
- email, if present, must be a valid email format
- is_authenticated must be true for access to protected resources

## Security Context Entity

### Fields
- **token_valid** (Boolean)
  - Indicates if the provided JWT token is valid
  - Checked before processing any protected endpoint
  - Required for access control

- **user_match** (Boolean)
  - Indicates if the user_id in token matches the user_id in URL path
  - Checked for cross-user data access prevention
  - Required for data isolation

- **permissions** (List<String>)
  - List of permissions granted to the authenticated user
  - Currently only supports 'read' and 'write' for user's own tasks
  - Optional field for future role-based access control

### Validation Rules
- token_valid must be true for access to protected endpoints
- user_match must be true to prevent cross-user data access
- permissions must be validated against required permissions for each operation

## State Transitions

### Authentication State
- Unauthenticated → Authenticated: When valid JWT token is presented and verified
- Authenticated → Unauthenticated: When token expires or is invalid
- Authenticated → Unauthenticated: When user ID in token doesn't match requested resource

## Constraints
- All JWT tokens must be signed with the shared BETTER_AUTH_SECRET
- Token expiration must be validated on each request
- User ID from token must match user ID in URL path for all operations
- All protected endpoints require valid authentication context