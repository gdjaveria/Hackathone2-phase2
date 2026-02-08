from sqlmodel import SQLModel
from typing import Any, Dict
from . import task, user


def create_base_model():
    """Base model that other models can inherit from"""
    return SQLModel