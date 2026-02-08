# Quickstart Guide: Authentication and Security Integration

## Overview
This guide provides instructions for setting up, running, and testing the JWT-based authentication and user isolation features for the Todo API backend service.

## Prerequisites
- Python 3.11+
- pip package manager
- Git
- Access to Neon PostgreSQL (or local PostgreSQL for development)
- Better Auth configured on the frontend

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd <repository-directory>
```

### 2. Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Environment Configuration
Create a `.env` file in the project root with the following variables:

```env
DATABASE_URL=postgresql://username:password@neon-host.region.neon.tech/dbname
TEST_DATABASE_URL=postgresql://username:password@neon-host.region.neon.tech/test_dbname
BETTER_AUTH_SECRET=your-super-secret-auth-key-here
```

### 5. Database Setup
Run the database migrations to ensure all tables exist:

```bash
cd backend
alembic upgrade head
```

## Running the Application

### Development Mode
```bash
cd backend
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### Production Mode
```bash
cd backend
gunicorn src.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## Authentication Setup

### 1. JWT Secret Configuration
Ensure the `BETTER_AUTH_SECRET` in your environment matches the secret used by Better Auth on the frontend.

### 2. Token Format
The system expects JWT tokens in the Authorization header:
```
Authorization: Bearer <jwt-token>
```

### 3. Token Claims
Valid tokens must contain:
- `sub`: User ID (required)
- `exp`: Expiration timestamp (required)
- `email`: User email (optional)

## API Endpoints

### Protected Task Endpoints (require valid JWT)
- `GET /api/v1/tasks/{user_id}` - Get all tasks for the specified user
- `POST /api/v1/tasks/{user_id}` - Create a new task for the specified user
- `GET /api/v1/tasks/{user_id}/{task_id}` - Get a specific task
- `PUT /api/v1/tasks/{user_id}/{task_id}` - Update a specific task
- `DELETE /api/v1/tasks/{user_id}/{task_id}` - Delete a specific task
- `PATCH /api/v1/tasks/{user_id}/{task_id}/toggle-complete` - Toggle task completion status

### Authentication Endpoints
- `GET /api/v1/health` - Check if the service is running (public)
- `GET /api/v1/ready` - Check if the service is ready to accept requests (public)

## Testing Authentication

### Valid Token Test
```bash
curl -H "Authorization: Bearer <valid-jwt-token>" \
     http://localhost:8000/api/v1/tasks/1
```

### Invalid Token Test
```bash
curl -H "Authorization: Bearer <invalid-jwt-token>" \
     http://localhost:8000/api/v1/tasks/1
# Expected response: 401 Unauthorized
```

### Missing Token Test
```bash
curl http://localhost:8000/api/v1/tasks/1
# Expected response: 401 Unauthorized
```

### User ID Mismatch Test
```bash
# Token with user_id: 1 but requesting user_id: 2
curl -H "Authorization: Bearer <jwt-token-for-user-1>" \
     http://localhost:8000/api/v1/tasks/2
# Expected response: 401 or 403 depending on implementation
```

## Testing

### Running Tests
```bash
cd backend
pytest
```

### Running Authentication-Specific Tests
```bash
cd backend
pytest tests/test_auth.py
```

### Running Tests with Coverage
```bash
cd backend
pytest --cov=src tests/
```

## API Documentation
Interactive API documentation is available at:
- `http://localhost:8000/docs` (Swagger UI)
- `http://localhost:8000/redoc` (ReDoc)

Authentication requirements are documented in the security schemes section.

## Troubleshooting

### Common Issues
1. **401 Unauthorized Errors**: Verify your JWT token is valid and not expired
2. **User ID Mismatch**: Ensure the user ID in your token matches the user ID in the URL path
3. **Invalid Signature**: Check that the BETTER_AUTH_SECRET matches between frontend and backend
4. **Database Connection Error**: Verify your DATABASE_URL in the .env file

### Debugging Authentication
Enable debug logging by setting:
```env
LOG_LEVEL=DEBUG
```

### Useful Commands
- Check if the service is running: `curl http://localhost:8000/api/v1/health`
- Validate a JWT token: Use online JWT decoders to inspect token contents
- Test token expiration: Manually set an expired timestamp in the token's 'exp' claim