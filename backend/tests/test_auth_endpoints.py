import pytest
from fastapi.testclient import TestClient
from src.main import app
from sqlmodel import Session, SQLModel, create_engine
from sqlalchemy.pool import StaticPool
from src.config.database import get_session
from src.models.user import User
from passlib.context import CryptContext


@pytest.fixture(name="session")
def session_fixture():
    engine = create_engine(
        "sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
    SQLModel.metadata.create_all(engine)
    with Session(engine) as session:
        yield session


@pytest.fixture(name="client")
def client_fixture(session: Session):
    def get_session_override():
        return session

    app.dependency_overrides[get_session] = get_session_override
    client = TestClient(app)
    yield client
    app.dependency_overrides.clear()


def test_register_new_user(client: TestClient, session: Session):
    """Test registering a new user"""
    user_data = {
        "email": "test@example.com",
        "username": "testuser",
        "password": "testpassword",
        "first_name": "Test",
        "last_name": "User"
    }
    
    response = client.post("/api/v1/auth/register", json=user_data)
    assert response.status_code == 200
    
    data = response.json()
    assert data["email"] == "test@example.com"
    assert data["username"] == "testuser"
    assert data["id"] == 1  # First user should have ID 1


def test_login_user(client: TestClient, session: Session):
    """Test logging in with a registered user"""
    # First register a user
    user_data = {
        "email": "login@example.com",
        "username": "loginuser",
        "password": "testpassword",
        "first_name": "Login",
        "last_name": "User"
    }
    
    response = client.post("/api/v1/auth/register", json=user_data)
    assert response.status_code == 200
    
    # Now try to log in
    login_data = {
        "username": "login@example.com",  # Using email as username
        "password": "testpassword"
    }
    
    response = client.post("/api/v1/auth/login", data=login_data)
    assert response.status_code == 200
    
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_get_current_user_profile(client: TestClient, session: Session):
    """Test getting current user profile (requires authentication)"""
    # This test would require a valid JWT token to be passed in the Authorization header
    # For now, we'll test that a request without a token fails
    response = client.get("/api/v1/auth/me")
    # Without a token, this should return 403 or 401
    assert response.status_code in [401, 403]


def test_logout_user(client: TestClient, session: Session):
    """Test logging out (requires authentication)"""
    # This test would require a valid JWT token to be passed in the Authorization header
    # For now, we'll test that a request without a token fails
    response = client.post("/api/v1/auth/logout")
    # Without a token, this should return 403 or 401
    assert response.status_code in [401, 403]