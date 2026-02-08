export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  TASKS: {
    BASE: '/tasks',
    TOGGLE: (id: string) => `/tasks/${id}/toggle`,
  },
};

export const ROUTES = {
  SIGNUP: '/signup',
  SIGNIN: '/signin',
  DASHBOARD: '/dashboard',
  HOME: '/',
};

export const MESSAGES = {
  ERROR: {
    NETWORK: 'Network error. Please check your connection.',
    UNAUTHORIZED: 'Unauthorized. Please log in again.',
    GENERIC: 'An error occurred. Please try again.',
  },
  SUCCESS: {
    TASK_CREATED: 'Task created successfully!',
    TASK_UPDATED: 'Task updated successfully!',
    TASK_DELETED: 'Task deleted successfully!',
    TASK_TOGGLED: 'Task status updated!',
  },
};