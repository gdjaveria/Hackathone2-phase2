'use client';

import { useState } from 'react';
import { Task } from '@/src/types/task';
import { useTasks } from '@/src/hooks/useTasks';
import { formatDate } from '@/src/utils/helpers';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const { toggleTaskCompletion, updateTask, deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);

  const handleToggle = async () => {
    await toggleTaskCompletion(task.id);
  };

  const handleEdit = async () => {
    await updateTask(task.id, { title: editValue, description: editDescription });
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(task.id);
    }
  };

  return (
    <div className="task-card">
      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="input-field w-full"
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="input-field w-full"
            rows={3}
          />
          <div className="flex space-x-2">
            <button onClick={handleEdit} className="btn-primary text-sm">
              Save
            </button>
            <button 
              onClick={() => {
                setIsEditing(false);
                setEditValue(task.title);
                setEditDescription(task.description);
              }} 
              className="btn-secondary text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggle}
              className="mt-1 mr-3 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <div className="flex-1 min-w-0">
              <h3 className={`text-lg font-medium ${task.completed ? 'task-completed' : ''}`}>
                {task.title}
              </h3>
              {task.description && (
                <p className={`mt-1 text-gray-600 dark:text-gray-300 ${task.completed ? 'task-completed' : ''}`}>
                  {task.description}
                </p>
              )}
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                Created: {formatDate(task.createdAt)} | Updated: {formatDate(task.updatedAt)}
              </p>
            </div>
          </div>
          
          <div className="mt-4 flex justify-end space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="btn-secondary text-sm"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="btn-danger text-sm"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}