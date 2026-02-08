from sqlmodel import create_engine, SQLModel
from sqlalchemy.pool import QueuePool
import os
from dotenv import load_dotenv

# Import models to ensure they are registered with SQLModel metadata
from ..models import task, user

load_dotenv()

# Get database URL from environment variable
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./todo_app.db")

# For PostgreSQL specifically
if "postgresql" in DATABASE_URL:
    # Use PostgreSQL for production
    engine = create_engine(
        DATABASE_URL,
        poolclass=QueuePool,
        pool_size=5,
        max_overflow=10,
        pool_pre_ping=True,
        pool_recycle=300,
    )
else:
    # For SQLite (used in local development)
    engine = create_engine(DATABASE_URL, echo=True)


def get_session():
    from sqlmodel import Session
    with Session(engine) as session:
        yield session


# For Alembic migrations
def get_engine():
    return engine


# Create all tables
def create_db_and_tables():
    SQLModel.metadata.create_all(engine)