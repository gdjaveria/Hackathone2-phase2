from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    # Database settings
    database_url: str
    test_database_url: Optional[str] = None

    # Auth settings
    better_auth_secret: str

    # API settings
    api_v1_prefix: str = "/api/v1"
    debug: bool = False
    project_name: str = "Todo API"
    version: str = "1.0.0"
    description: str = "API for managing user tasks in the Todo application"
    
    # Server settings
    api_host: str = "0.0.0.0"
    api_port: int = 8000
    better_auth_url: str = "http://localhost:3000"

    class Config:
        env_file = ".env"


settings = Settings()