'use client';

import { ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/hooks/useAuth';

interface ProtectedRouteProps {
  children: ReactNode;
  fallback?: ReactNode; // Optional fallback while checking auth status
}

export function ProtectedRoute({ children, fallback = null }: ProtectedRouteProps) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      // Redirect to sign in if not authenticated
      router.push('/signin');
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    // Show fallback while checking auth status
    return fallback || <div>Checking authentication...</div>;
  }

  if (!isAuthenticated) {
    // Don't render children if not authenticated
    return null;
  }

  // Render children if authenticated
  return <>{children}</>;
}