from src.config.database import create_db_and_tables, engine
from sqlalchemy import inspect

print('Starting the backend server...')
print('Initializing database tables...')

# Create the tables
create_db_and_tables()
print('Database tables initialized successfully!')

# Check what tables exist
inspector = inspect(engine)
tables = inspector.get_table_names()
print(f'Tables in database: {tables}')

# Check for specific tables
if 'tasks' in tables:
    print('✅ Tasks table: EXISTS')
else:
    print('❌ Tasks table: MISSING')

if 'users' in tables:
    print('✅ Users table: EXISTS')
else:
    print('❌ Users table: MISSING')

if 'alembic_version' in tables:
    print('✅ Alembic version table: EXISTS')
else:
    print('❌ Alembic version table: MISSING')

print('Database verification complete!')