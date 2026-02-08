# Todo Backend API

Backend API for the Todo Full-Stack Web Application with Neon PostgreSQL integration. This service provides REST endpoints for managing user tasks with proper data persistence, validation, and error handling.

## Features

- REST API for task management (create, read, update, delete, toggle completion)
- Data persistence in Neon Serverless PostgreSQL
- Proper validation and error handling
- Health and readiness endpoints
- Type safety with Pydantic models
- JWT-based authentication and user isolation
- Secure multi-user access with proper authorization

## Tech Stack

- Python 3.11
- FastAPI
- SQLModel
- Pydantic
- SQLAlchemy
- PyJWT
- PostgreSQL

## Authentication

This API uses JWT-based authentication. All task endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <jwt-token>
```

The token must contain a `sub` claim with the user ID that matches the user ID in the URL path. For example, to access tasks for user ID 1, the token must have `sub: 1` and the request must be made to `/api/v1/tasks/1`.

## Setup

1. Clone the repository
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set up environment variables (see `.env.example`)
5. Run database migrations:
   ```bash
   alembic upgrade head
   ```
6. Start the server:
   ```bash
   uvicorn src.main:app --reload
   ```

## API Documentation

API documentation is available at `/docs` (Swagger UI) and `/redoc` (ReDoc) when the server is running.