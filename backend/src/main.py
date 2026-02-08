from fastapi import FastAPI, HTTPException, Request
from src.api.v1.router import api_router
from src.config.settings import settings
from src.utils import exceptions
from fastapi.middleware.cors import CORSMiddleware
from src.config.database import create_db_and_tables
from src.middleware.auth import jwt_auth_middleware


def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.project_name,
        version=settings.version,
        description=settings.description,
    )

    # Add authentication middleware
    app.middleware("http")(jwt_auth_middleware)

    # Add CORS middleware
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],  # In production, replace with specific origins
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Register exception handlers
    app.add_exception_handler(HTTPException, exceptions.http_exception_handler)
    app.add_exception_handler(422, exceptions.validation_exception_handler)
    app.add_exception_handler(401, exceptions.unauthorized_exception_handler)
    app.add_exception_handler(403, exceptions.forbidden_exception_handler)
    app.add_exception_handler(500, exceptions.general_exception_handler)

    # Event handlers for startup and shutdown
    @app.on_event("startup")
    async def startup_event():
        print("Starting up the application...")
        print("Creating database tables if they don't exist...")
        create_db_and_tables()
        print("Database tables created successfully!")
        print("Application startup complete!")

    @app.on_event("shutdown")
    async def shutdown_event():
        print("Shutting down the application...")

    # Include API routes
    app.include_router(api_router, prefix=settings.api_v1_prefix)

    # Health check endpoints
    @app.get("/health")
    def health_check():
        return {"status": "healthy"}

    @app.get("/ready")
    def readiness_check():
        # Here you could add checks for database connectivity, etc.
        return {"status": "ready"}

    # Include health endpoints in the API as well
    from src.api.v1.endpoints import health
    app.include_router(health.router, prefix=settings.api_v1_prefix)

    return app


app = create_app()


if __name__ == "__main__":
    import uvicorn
    print("Starting the backend server...")
    print("Initializing database tables...")
    create_db_and_tables()
    print("Database tables initialized successfully!")
    print("Starting FastAPI application...")
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )