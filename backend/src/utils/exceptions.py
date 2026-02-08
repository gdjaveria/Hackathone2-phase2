from fastapi import Request, HTTPException
from fastapi.responses import JSONResponse
from pydantic import ValidationError
from sqlalchemy.exc import IntegrityError
from typing import Dict, Any


async def http_exception_handler(request: Request, exc: HTTPException):
    """
    Global exception handler for HTTPException
    """
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


async def validation_exception_handler(request: Request, exc: ValidationError):
    """
    Global exception handler for validation errors
    """
    errors = []
    for error in exc.errors():
        errors.append({
            "loc": error["loc"],
            "msg": error["msg"],
            "type": error["type"]
        })
    
    return JSONResponse(
        status_code=422,
        content={
            "detail": "Validation error",
            "errors": errors
        }
    )


async def not_found_exception_handler(request: Request, exc: HTTPException):
    """
    Global exception handler for 404 errors
    """
    return JSONResponse(
        status_code=404,
        content={"detail": "Resource not found"}
    )


async def unauthorized_exception_handler(request: Request, exc: HTTPException):
    """
    Global exception handler for 401 Unauthorized errors
    """
    return JSONResponse(
        status_code=401,
        content={"detail": exc.detail}
    )


async def forbidden_exception_handler(request: Request, exc: HTTPException):
    """
    Global exception handler for 403 Forbidden errors
    """
    return JSONResponse(
        status_code=403,
        content={"detail": exc.detail}
    )


async def integrity_error_handler(request: Request, exc: IntegrityError):
    """
    Global exception handler for database integrity errors
    """
    return JSONResponse(
        status_code=400,
        content={"detail": f"Integrity error: {str(exc.orig)}"}
    )


async def general_exception_handler(request: Request, exc: Exception):
    """
    Global exception handler for general errors
    """
    return JSONResponse(
        status_code=500,
        content={"detail": f"Internal server error: {str(exc)}"}
    )