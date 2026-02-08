'use client';

import { signIn, signOut, useSession } from 'next-auth/react';
import Link from 'next/link';

const HeaderClient = () => {
  const { data: session } = useSession();

  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold flex items-center">
          <span className="mr-2">✅</span>
          <span>TodoMaster</span>
        </Link>
        
        <nav className="hidden md:flex space-x-8">
          <Link href="/" className="hover:text-blue-200 transition-colors">Home</Link>
          <Link href="/dashboard" className="hover:text-blue-200 transition-colors">Dashboard</Link>
          <Link href="/about" className="hover:text-blue-200 transition-colors">About</Link>
        </nav>
        
        <div className="flex items-center space-x-4">
          {session ? (
            <div className="flex items-center space-x-3">
              <span className="hidden md:inline">Welcome, {session.user?.name || session.user?.email}</span>
              <button 
                onClick={() => signOut()} 
                className="bg-white text-indigo-700 px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button 
              onClick={() => signIn()} 
              className="bg-white text-indigo-700 px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors"
            >
              Sign In
            </button>
          )}
          
          <button className="md:hidden text-xl">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeaderClient;