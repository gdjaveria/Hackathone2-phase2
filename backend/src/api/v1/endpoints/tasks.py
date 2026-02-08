from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session
from typing import List
from src.config.database import get_session
from src.models.task import Task
from src.schemas.task import TaskCreate, TaskRead, TaskUpdate, TaskToggleComplete
from src.services.task_service import TaskService
from src.config.auth import get_current_user, TokenData

router = APIRouter()


@router.post("/{user_id}", response_model=TaskRead, status_code=201)
def create_task(
    user_id: int,
    task: TaskCreate,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Create a new task for the specified user
    """
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Not authorized to create tasks for another user"
        )
    
    # Set the user_id from the authenticated user
    task_with_user = TaskCreate(**task.model_dump(), user_id=current_user.user_id)
    db_task = TaskService.create_task(session, task_with_user)
    return db_task


@router.get("/{user_id}", response_model=List[TaskRead])
def read_tasks(
    user_id: int,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get all tasks for the specified user
    """
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Not authorized to view tasks for another user"
        )
    
    tasks = TaskService.get_tasks(session, user_id)
    return tasks


@router.get("/{user_id}/{task_id}", response_model=TaskRead)
def read_task(
    user_id: int,
    task_id: int,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get a specific task by ID for the specified user
    """
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Not authorized to view tasks for another user"
        )
    
    db_task = TaskService.get_task_by_id_and_user(session, task_id, user_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    return db_task


@router.put("/{user_id}/{task_id}", response_model=TaskRead)
def update_task(
    user_id: int,
    task_id: int,
    task_update: TaskUpdate,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Update a specific task for the specified user
    """
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Not authorized to update tasks for another user"
        )
    
    db_task = TaskService.update_task_for_user(session, task_id, user_id, task_update)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    return db_task


@router.delete("/{user_id}/{task_id}")
def delete_task(
    user_id: int,
    task_id: int,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Delete a specific task for the specified user
    """
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Not authorized to delete tasks for another user"
        )
    
    success = TaskService.delete_task_for_user(session, task_id, user_id)
    if not success:
        raise HTTPException(status_code=404, detail="Task not found")
    return {"message": "Task deleted successfully"}


@router.patch("/{user_id}/{task_id}/toggle-complete", response_model=TaskRead)
def toggle_task_complete(
    user_id: int,
    task_id: int,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Toggle the completion status of a specific task for the specified user
    """
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Not authorized to modify tasks for another user"
        )
    
    db_task = TaskService.toggle_task_completion_for_user(session, task_id, user_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    return db_task