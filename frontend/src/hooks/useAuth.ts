'use client';

import { useState } from 'react';
import { useSession, signIn as nextSignIn, signOut as nextSignOut } from 'next-auth/react';
import { AuthService } from '../services/auth-service';

export const useAuth = () => {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signUp = async (userData: { email: string; password: string; first_name?: string; last_name?: string; username: string }) => {
    setLoading(true);
    setError(null);

    try {
      const result = await AuthService.signUp(userData);
      if (result.success) {
        // Automatically sign in after successful sign up
        const signInResult = await nextSignIn('credentials', {
          email: userData.email,
          password: userData.password,
          redirect: false,
        });
        
        if (signInResult?.error) {
          setError(signInResult.error);
          return { success: false, message: signInResult.error };
        }
      } else {
        setError(result.message || 'Sign up failed');
      }
      return result;
    } catch (err) {
      setError('An error occurred during sign up');
      console.error(err);
      return { success: false, message: 'An error occurred during sign up' };
    } finally {
      setLoading(false);
    }
  };

  const signInUser = async (email: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      // Call the auth service to get the token
      const result = await AuthService.signIn({ email, password });

      if (result.success && result.data?.access_token) {
        // Store the token in localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('authToken', result.data.access_token);
        }

        // Use NextAuth's signIn function to establish session
        const signInResult = await nextSignIn('credentials', {
          email,
          password,
          redirect: false, // Prevent automatic redirect
        });

        if (signInResult?.error) {
          setError(signInResult.error);
          return { success: false, message: signInResult.error };
        }
      } else {
        setError(result.message || 'Sign in failed');
        return result;
      }

      return { success: true, message: 'Sign in successful' };
    } catch (err) {
      setError('An error occurred during sign in');
      console.error(err);
      return { success: false, message: 'An error occurred during sign in' };
    } finally {
      setLoading(false);
    }
  };

  const signOutUser = async () => {
    setLoading(true);
    setError(null);

    try {
      // Clear the stored token
      if (typeof window !== 'undefined') {
        localStorage.removeItem('authToken');
      }

      // Call the auth service to handle backend logout
      await AuthService.signOut();

      // Sign out of NextAuth session
      await nextSignOut({ redirect: false }); // Prevent automatic redirect
      return { success: true, message: 'Sign out successful' };
    } catch (err) {
      setError('An error occurred during sign out');
      console.error(err);
      return { success: false, message: 'An error occurred during sign out' };
    } finally {
      setLoading(false);
    }
  };

  return {
    user: session?.user,
    isAuthenticated: status === 'authenticated',
    loading,
    error,
    signUp,
    signIn: signInUser,
    signOut: signOutUser,
    status,
  };
};