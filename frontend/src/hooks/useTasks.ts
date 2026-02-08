import { useState, useEffect } from 'react';
import { TaskService } from '../services/task-service';
import { Task } from '../types/task';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch tasks when the hook mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await TaskService.getAllTasks();
      if (result.success && result.data) {
        setTasks(result.data);
      } else {
        setError(result.message || 'Failed to fetch tasks');
      }
    } catch (err) {
      setError('An error occurred while fetching tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await TaskService.createTask(taskData);
      if (result.success && result.data) {
        setTasks(prev => [...prev, result.data!]);
        return result;
      } else {
        setError(result.message || 'Failed to create task');
        return result;
      }
    } catch (err) {
      setError('An error occurred while creating task');
      console.error(err);
      return { success: false, message: 'An error occurred while creating task' };
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (id: string, taskData: Partial<Omit<Task, 'id' | 'userId' | 'createdAt' | 'updatedAt'>>) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await TaskService.updateTask(id, taskData);
      if (result.success && result.data) {
        setTasks(prev => prev.map(task => task.id === id ? result.data! : task));
        return result;
      } else {
        setError(result.message || 'Failed to update task');
        return result;
      }
    } catch (err) {
      setError('An error occurred while updating task');
      console.error(err);
      return { success: false, message: 'An error occurred while updating task' };
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskCompletion = async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await TaskService.toggleTaskCompletion(id);
      if (result.success && result.data) {
        setTasks(prev => prev.map(task => 
          task.id === id ? { ...task, completed: !task.completed } : result.data!
        ));
        return result;
      } else {
        setError(result.message || 'Failed to toggle task completion');
        return result;
      }
    } catch (err) {
      setError('An error occurred while toggling task completion');
      console.error(err);
      return { success: false, message: 'An error occurred while toggling task completion' };
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await TaskService.deleteTask(id);
      if (result.success) {
        setTasks(prev => prev.filter(task => task.id !== id));
        return result;
      } else {
        setError(result.message || 'Failed to delete task');
        return result;
      }
    } catch (err) {
      setError('An error occurred while deleting task');
      console.error(err);
      return { success: false, message: 'An error occurred while deleting task' };
    } finally {
      setLoading(false);
    }
  };

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    toggleTaskCompletion,
    deleteTask,
  };
};