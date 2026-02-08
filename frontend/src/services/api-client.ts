import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

// Create an axios instance
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
apiClient.interceptors.request.use(
  (config: AxiosRequestConfig): Promise<AxiosRequestConfig> => {
    // Retrieve token from localStorage or sessionStorage
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    // Handle specific error cases
    if (error.response?.status === 401) {
      // Redirect to login if unauthorized
      typeof window !== 'undefined' && (window.location.href = '/signin');
    }

    return Promise.reject(error);
  }
);

export default apiClient;