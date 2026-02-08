from fastapi import APIRouter
from src.schemas.health import HealthResponse, ReadyResponse

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
def health_check():
    """
    Health check endpoint
    """
    return HealthResponse(status="healthy")


@router.get("/ready", response_model=ReadyResponse)
def readiness_check():
    """
    Readiness check endpoint
    """
    return ReadyResponse(status="ready")