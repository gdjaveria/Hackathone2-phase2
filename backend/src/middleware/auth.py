from fastapi import Request, HTTPException, status
from fastapi.security.utils import get_authorization_scheme_param
from src.config.auth import verify_token_signature, extract_user_id_from_token


async def jwt_auth_middleware(request: Request, call_next):
    """
    JWT Authentication Middleware
    """
    # Extract authorization header
    authorization = request.headers.get("Authorization")
    if not authorization:
        # For endpoints that require authentication, this will be handled by the dependency
        # For now, just continue with the request
        response = await call_next(request)
        return response

    # Get the token scheme and credentials
    scheme, credentials = get_authorization_scheme_param(authorization)
    
    if scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication scheme, use Bearer token",
        )
    
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No token provided",
        )
    
    # Verify the token
    token_data = verify_token_signature(credentials)
    if not token_data:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )
    
    # Add user info to request state
    request.state.user_id = token_data.user_id
    request.state.email = token_data.email
    
    response = await call_next(request)
    return response


def extract_token_from_header(authorization_header: str):
    """
    Extract JWT token from Authorization header
    """
    if not authorization_header:
        return None
    
    scheme, credentials = get_authorization_scheme_param(authorization_header)
    
    if scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication scheme, use Bearer token",
        )
    
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No token provided",
        )
    
    return credentials