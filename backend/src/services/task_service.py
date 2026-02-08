from sqlmodel import Session, select
from typing import List, Optional
from ..models.task import Task, TaskRead, TaskUpdate
from ..schemas.task import TaskCreate


class TaskService:
    @staticmethod
    def create_task(session: Session, task_data: TaskCreate) -> Task:
        """
        Create a new task
        """
        db_task = Task.from_orm(task_data)
        session.add(db_task)
        session.commit()
        session.refresh(db_task)
        return db_task

    @staticmethod
    def get_task_by_id(session: Session, task_id: int) -> Optional[Task]:
        """
        Get a task by its ID
        """
        return session.get(Task, task_id)

    @staticmethod
    def get_task_by_id_and_user(session: Session, task_id: int, user_id: int) -> Optional[Task]:
        """
        Get a task by its ID for a specific user
        """
        statement = select(Task).where(Task.id == task_id, Task.user_id == user_id)
        result = session.exec(statement)
        return result.first()

    @staticmethod
    def get_tasks(session: Session, user_id: int) -> List[Task]:
        """
        Get all tasks for a specific user
        """
        statement = select(Task).where(Task.user_id == user_id)
        results = session.exec(statement)
        return results.all()

    @staticmethod
    def update_task(session: Session, task_id: int, task_data: TaskUpdate) -> Optional[Task]:
        """
        Update a task with new data
        """
        db_task = session.get(Task, task_id)
        if db_task:
            # Update only the fields that are provided
            for field, value in task_data.model_dump(exclude_unset=True).items():
                setattr(db_task, field, value)

            session.add(db_task)
            session.commit()
            session.refresh(db_task)
        return db_task

    @staticmethod
    def update_task_for_user(session: Session, task_id: int, user_id: int, task_data: TaskUpdate) -> Optional[Task]:
        """
        Update a task with new data for a specific user
        """
        db_task = TaskService.get_task_by_id_and_user(session, task_id, user_id)
        if db_task:
            # Update only the fields that are provided
            for field, value in task_data.model_dump(exclude_unset=True).items():
                setattr(db_task, field, value)

            session.add(db_task)
            session.commit()
            session.refresh(db_task)
        return db_task

    @staticmethod
    def delete_task(session: Session, task_id: int) -> bool:
        """
        Delete a task by its ID
        """
        db_task = session.get(Task, task_id)
        if db_task:
            session.delete(db_task)
            session.commit()
            return True
        return False

    @staticmethod
    def delete_task_for_user(session: Session, task_id: int, user_id: int) -> bool:
        """
        Delete a task by its ID for a specific user
        """
        db_task = TaskService.get_task_by_id_and_user(session, task_id, user_id)
        if db_task:
            session.delete(db_task)
            session.commit()
            return True
        return False

    @staticmethod
    def toggle_task_completion(session: Session, task_id: int) -> Optional[Task]:
        """
        Toggle the completion status of a task
        """
        db_task = session.get(Task, task_id)
        if db_task:
            db_task.completed = not db_task.completed
            session.add(db_task)
            session.commit()
            session.refresh(db_task)
        return db_task

    @staticmethod
    def toggle_task_completion_for_user(session: Session, task_id: int, user_id: int) -> Optional[Task]:
        """
        Toggle the completion status of a task for a specific user
        """
        db_task = TaskService.get_task_by_id_and_user(session, task_id, user_id)
        if db_task:
            db_task.completed = not db_task.completed
            session.add(db_task)
            session.commit()
            session.refresh(db_task)
        return db_task