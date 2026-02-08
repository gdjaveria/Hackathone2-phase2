'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { useAuth } from '@/src/hooks/useAuth';

const DashboardLayoutClient = ({ children }: { children: ReactNode }) => {
  const { user, signOut, loading } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Todo Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              {user && (
                <span className="text-gray-700 dark:text-gray-300">
                  Welcome, {user.name || user.email}
                </span>
              )}
              <button
                onClick={handleSignOut}
                disabled={loading}
                className="btn-secondary text-sm"
              >
                {loading ? 'Signing out...' : 'Sign out'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayoutClient;