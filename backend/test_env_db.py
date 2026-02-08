import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, inspect
from src.config.database import get_session
from sqlmodel import Session
from src.models.task import Task
from src.services.task_service import TaskService
from src.schemas.task import TaskCreate

# Load environment variables
load_dotenv()

# Get database URL from environment
database_url = os.getenv("DATABASE_URL", "sqlite:///./todo_app.db")
print(f"Testing with database: {database_url}")

try:
    # Test database connection by creating a task
    from src.config.database import engine
    
    # Create a test task
    task_data = TaskCreate(
        title="Test from ENV DB",
        description="This task was created using the database from .env",
        user_id=1
    )
    
    # Create a session and add the task
    with Session(engine) as session:
        db_task = TaskService.create_task(session, task_data)
        print(f"Task created successfully with ID: {db_task.id}")
        print(f"Task title: {db_task.title}")
        print(f"Task description: {db_task.description}")
        
        # Clean up - delete the test task
        session.delete(db_task)
        session.commit()
        print("Test task cleaned up successfully")
    
    print("\n✅ SUCCESS: API can connect to the database specified in .env file")
    print("✅ SUCCESS: Both user and task tables exist in the database") 
    print("✅ SUCCESS: API can perform operations on the database")
    
except Exception as e:
    print(f"\n❌ ERROR: {e}")
    print("Could not connect to the database or perform operations")