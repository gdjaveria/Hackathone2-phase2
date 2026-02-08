import apiClient from './api-client';
import { Task } from '../types/task';

/**
 * Service for handling task operations
 */
export class TaskService {
  /**
   * Fetch all tasks for the authenticated user
   */
  static async getAllTasks(): Promise<{ success: boolean; data?: Task[]; message?: string }> {
    try {
      const response = await apiClient.get('/tasks');
      
      return {
        success: true,
        data: response.data?.data,
      };
    } catch (error: any) {
      console.error('Get tasks error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch tasks',
      };
    }
  }

  /**
   * Create a new task
   */
  static async createTask(taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<{ success: boolean; data?: Task; message?: string }> {
    try {
      const response = await apiClient.post('/tasks', taskData);
      
      return {
        success: true,
        data: response.data?.data,
      };
    } catch (error: any) {
      console.error('Create task error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create task',
      };
    }
  }

  /**
   * Update an existing task
   */
  static async updateTask(id: string, taskData: Partial<Omit<Task, 'id' | 'userId' | 'createdAt' | 'updatedAt'>>): Promise<{ success: boolean; data?: Task; message?: string }> {
    try {
      const response = await apiClient.put(`/tasks/${id}`, taskData);
      
      return {
        success: true,
        data: response.data?.data,
      };
    } catch (error: any) {
      console.error('Update task error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update task',
      };
    }
  }

  /**
   * Toggle task completion status
   */
  static async toggleTaskCompletion(id: string): Promise<{ success: boolean; data?: Task; message?: string }> {
    try {
      const response = await apiClient.patch(`/tasks/${id}/toggle`);
      
      return {
        success: true,
        data: response.data?.data,
      };
    } catch (error: any) {
      console.error('Toggle task error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to toggle task completion',
      };
    }
  }

  /**
   * Delete a task
   */
  static async deleteTask(id: string): Promise<{ success: boolean; message?: string }> {
    try {
      await apiClient.delete(`/tasks/${id}`);
      
      return {
        success: true,
        message: 'Task deleted successfully',
      };
    } catch (error: any) {
      console.error('Delete task error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete task',
      };
    }
  }
}