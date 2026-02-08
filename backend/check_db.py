import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, inspect
from sqlalchemy.exc import OperationalError, ProgrammingError

# Load environment variables
load_dotenv()

# Get database URL from environment
database_url = os.getenv("DATABASE_URL", "sqlite:///./todo_app.db")
print(f"Attempting to connect to database: {database_url}")

try:
    # Create engine
    engine = create_engine(database_url)
    
    # Try to connect and inspect tables
    inspector = inspect(engine)
    tables = inspector.get_table_names()
    
    print(f"Connection successful!")
    print(f"Tables in database: {tables}")
    
    # Check for specific tables
    if 'tasks' in tables:
        print("- Tasks table: EXISTS")
    else:
        print("- Tasks table: MISSING")
        
    if 'users' in tables:
        print("- Users table: EXISTS")
    else:
        print("- Users table: MISSING")
        
    # Close the connection
    engine.dispose()
    
except OperationalError as e:
    print(f"Operational Error - Could not connect to database: {e}")
    print("This is likely because the database URL in .env points to a remote database that we don't have access to.")
    
except ProgrammingError as e:
    print(f"Programming Error - Issue with database query: {e}")
    
except Exception as e:
    print(f"General Error connecting to database: {e}")