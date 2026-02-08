import apiClient from '@/src/services/api-client';

export class AuthService {
  static async signUp(userData: { email: string; password: string; first_name?: string; last_name?: string; username: string }) {
    try {
      // Prepare the request body with user data (excluding password)
      const requestBody = {
        email: userData.email,
        username: userData.username,
        first_name: userData.first_name || '',
        last_name: userData.last_name || ''
      };

      // Construct the URL with query parameters
      const baseUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'}/api/auth/register`;
      const separator = baseUrl.includes('?') ? '&' : '?';
      const fullUrl = `${baseUrl}${separator}password=${encodeURIComponent(userData.password)}`;

      // Use fetch to send the request
      const response = await fetch(fullUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Registration failed');
      }

      const data = await response.json();
      return {
        success: true,
        data: data,
      };
    } catch (error: any) {
      console.error('Signup error:', error);
      return {
        success: false,
        message: error.message || 'Signup failed',
      };
    }
  }

  static async signIn(credentials: { email: string; password: string }) {
    try {
      // For login, we need to send form data (OAuth2PasswordRequestForm)
      const formData = new FormData();
      formData.append('username', credentials.email); // Using email as username
      formData.append('password', credentials.password);

      // Using fetch to call the login endpoint with form data
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'}/api/auth/login`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Login failed');
      }

      const data = await response.json();
      return {
        success: true,
        data: data,
      };
    } catch (error: any) {
      console.error('Signin error:', error);
      return {
        success: false,
        message: error.message || 'Invalid credentials',
      };
    }
  }

  static async signOut() {
    try {
      await apiClient.post('/auth/logout');
      
      return {
        success: true,
        message: 'Signed out successfully',
      };
    } catch (error: any) {
      console.error('Signout error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Signout failed',
      };
    }
  }
}