'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import { TaskService } from '@/src/services/task-service';
import { Task } from '@/src/types/task';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load tasks when component mounts
  useEffect(() => {
    if (user) {
      loadTasks();
    }
  }, [user]);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const result = await TaskService.getAllTasks();
      if (result.success && result.data) {
        setTasks(result.data);
      } else {
        setError(result.message || 'Failed to load tasks');
      }
    } catch (err) {
      setError('An error occurred while loading tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newTask.trim()) return;

    try {
      const result = await TaskService.createTask({
        title: newTask,
        completed: false,
      });

      if (result.success && result.data) {
        setTasks([...tasks, result.data]);
        setNewTask('');
      } else {
        setError(result.message || 'Failed to add task');
      }
    } catch (err) {
      setError('An error occurred while adding the task');
      console.error(err);
    }
  };

  const handleToggleTask = async (taskId: string) => {
    try {
      const result = await TaskService.toggleTaskCompletion(taskId);

      if (result.success && result.data) {
        setTasks(tasks.map(task => 
          task.id === taskId ? { ...task, completed: !task.completed } : result.data!
        ));
      } else {
        setError(result.message || 'Failed to update task');
      }
    } catch (err) {
      setError('An error occurred while updating the task');
      console.error(err);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      const result = await TaskService.deleteTask(taskId);

      if (result.success) {
        setTasks(tasks.filter(task => task.id !== taskId));
      } else {
        setError(result.message || 'Failed to delete task');
      }
    } catch (err) {
      setError('An error occurred while deleting the task');
      console.error(err);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            You need to be signed in to access the dashboard.
          </p>
          <a 
            href="/signin" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
          >
            Sign In
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome, {user.name || user.email}!</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your tasks efficiently</p>
        </div>

        {/* Add Task Form */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleAddTask} className="flex gap-3">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-grow input-field"
            />
            <button
              type="submit"
              className="btn-primary px-6"
            >
              Add
            </button>
          </form>
        </div>

        {/* Tasks List */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Your Tasks</h2>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 mx-auto"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Loading tasks...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-xl font-medium text-gray-800 dark:text-white mb-2">No tasks yet</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Add your first task to get started!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => (
                <div 
                  key={task.id} 
                  className={`task-card flex items-center justify-between ${task.completed ? 'task-completed' : ''}`}
                >
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleTask(task.id)}
                      className="h-5 w-5 text-blue-600 rounded mr-3"
                    />
                    <span className={task.completed ? 'line-through text-gray-500' : ''}>
                      {task.title}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="btn-danger text-sm px-3 py-1"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}