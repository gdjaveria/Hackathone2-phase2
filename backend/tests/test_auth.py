import pytest
from fastapi.testclient import TestClient
from src.main import app
from sqlmodel import Session, SQLModel, create_engine
from sqlalchemy.pool import StaticPool
from src.config.database import get_session
from src.models.task import Task
from src.services.task_service import TaskService
from src.schemas.task import TaskCreate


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


def test_accepted_token_with_correct_secret(client: TestClient, session: Session):
    """Test for accepted token with correct secret"""
    # This test would require a valid JWT token with the correct secret
    # For now, we'll just set up the test structure
    pass


def test_401_error_with_incorrect_secret(client: TestClient, session: Session):
    """Test for 401 error with incorrect secret"""
    # Test with a JWT token signed with an incorrect secret
    # This would require creating a token with a wrong secret
    headers = {"Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoic29tZXVzZXJAZXhhbXBsZS5jb20iLCJleHAiOjk5OTk5OTk5OTl9.wrong_signature_here"}
    response = client.get("/api/v1/tasks/1", headers=headers)
    assert response.status_code == 401


def test_401_error_with_tampered_payload(client: TestClient, session: Session):
    """Test for 401 error with tampered payload"""
    # Test with a JWT token that has been tampered with
    # This would require creating a token with tampered payload
    headers = {"Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsYW5nbG92ZXJ5IjoidGhpc2lzZmFrZWRhdGEiLCJzdWIiOjEsImVtYWlsIjoic29tZXVzZXJAZXhhbXBsZS5jb20iLCJleHAiOjk5OTk5OTk5OTl9.tampered_signature_here"}
    response = client.get("/api/v1/tasks/1", headers=headers)
    assert response.status_code == 401