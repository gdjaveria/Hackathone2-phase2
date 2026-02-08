# Quickstart Guide: Backend API and Database Integration

## Overview
This guide provides instructions for setting up, running, and testing the Todo API backend service with Neon PostgreSQL integration.

## Prerequisites
- Python 3.11+
- pip package manager
- Git
- Access to Neon PostgreSQL (or local PostgreSQL for development)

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
BETTER_AUTH_SECRET=your-secret-key-here
```

### 5. Database Setup
Run the database migrations to create the required tables:

```bash
alembic upgrade head
```

## Running the Application

### Development Mode
```bash
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### Production Mode
```bash
gunicorn src.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## API Endpoints

### Health Check
- `GET /api/v1/health` - Check if the service is running
- `GET /api/v1/ready` - Check if the service is ready to accept requests

### Task Management
- `GET /api/v1/tasks` - Get all tasks
- `POST /api/v1/tasks` - Create a new task
- `GET /api/v1/tasks/{id}` - Get a specific task
- `PUT /api/v1/tasks/{id}` - Update a specific task
- `DELETE /api/v1/tasks/{id}` - Delete a specific task
- `PATCH /api/v1/tasks/{id}/toggle-complete` - Toggle task completion status

## Testing

### Running Tests
```bash
pytest
```

### Running Tests with Coverage
```bash
pytest --cov=src
```

## Database Migrations
To create a new migration after making model changes:
```bash
alembic revision --autogenerate -m "Description of changes"
```

To apply the migration:
```bash
alembic upgrade head
```

## API Documentation
Interactive API documentation is available at:
- `http://localhost:8000/docs` (Swagger UI)
- `http://localhost:8000/redoc` (ReDoc)

## Troubleshooting

### Common Issues
1. **Database Connection Error**: Verify your DATABASE_URL in the .env file
2. **Migration Error**: Ensure the database exists and you have proper permissions
3. **Dependency Issues**: Make sure you're using Python 3.11+ and have activated the virtual environment

### Useful Commands
- Check if the service is running: `curl http://localhost:8000/api/v1/health`
- View application logs: `tail -f logs/app.log`