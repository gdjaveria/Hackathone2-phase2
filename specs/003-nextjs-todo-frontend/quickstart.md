# Quickstart Guide: Frontend Interface and API Client for Todo Full-Stack Web Application

## Overview
This guide provides instructions for setting up, running, and testing the Next.js frontend application with authentication and task management features.

## Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager
- Access to the backend API from Spec-1 and Spec-2 (running locally or remotely)
- The same `BETTER_AUTH_SECRET` used by the backend

## Setup Instructions

### 1. Clone and Navigate to Project
```bash
# If the frontend directory doesn't exist yet, create it
mkdir frontend
cd frontend
```

### 2. Initialize Next.js Project
```bash
# Create a new Next.js project with TypeScript and App Router
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# Or if starting fresh:
npx create-next-app@latest my-frontend --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd my-frontend
mv src/* ../frontend/  # Move to correct location
cd ..
```

### 3. Install Dependencies
```bash
cd frontend
npm install @better-auth/react @better-auth/next-js axios
```

### 4. Environment Configuration
Create a `.env.local` file in the frontend root directory:

```env
# Backend API base URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000  # Adjust to your backend URL

# Better Auth configuration
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000  # Same as backend URL
BETTER_AUTH_SECRET=your-shared-secret-here  # Must match backend secret
```

**Important**: The `BETTER_AUTH_SECRET` must be identical to the one used in the backend application.

### 5. Configure Better Auth Provider
Create `src/providers/AuthProvider.tsx`:

```tsx
'use client';

import { AuthProvider as BetterAuth } from '@better-auth/react';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <BetterAuth
      baseURL={process.env.NEXT_PUBLIC_BETTER_AUTH_URL || 'http://localhost:8000'}
      clientOptions={{
        // Configuration options
      }}
    >
      {children}
    </BetterAuth>
  );
}
```

### 6. Update Root Layout
Modify `src/app/layout.tsx` to include the AuthProvider:

```tsx
import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/providers/AuthProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Todo App',
  description: 'A secure todo application with authentication',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
```

## Running the Application

### 1. Start the Backend First
Ensure your backend API from Spec-1 and Spec-2 is running before starting the frontend.

### 2. Run the Frontend Development Server
```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:3000`.

## Key Features and Navigation

### Authentication Flow
1. Visit `/signup` to create a new account
2. Visit `/signin` to log in to an existing account
3. Click the logout button to end your session

### Task Management
1. Once logged in, navigate to the dashboard to view your tasks
2. Use the "Add Task" form to create new tasks
3. Click the checkbox to mark tasks as complete/incomplete
4. Use edit/delete buttons to modify existing tasks

## Testing the Application

### Manual Testing Checklist
- [ ] Successfully navigate to signup page and create a new account
- [ ] Log in with the newly created account
- [ ] Verify that the dashboard loads and shows no tasks initially
- [ ] Create a new task and verify it appears in the list
- [ ] Mark a task as complete and verify the UI updates
- [ ] Edit a task and verify changes persist
- [ ] Delete a task and verify it's removed from the list
- [ ] Log out and verify redirection to the login page
- [ ] Attempt to access the dashboard without authentication and verify redirect to login

### API Integration Testing
- [ ] Verify all API requests include the Authorization header with JWT token
- [ ] Test that unauthorized requests are properly rejected by the backend
- [ ] Verify that tasks are properly filtered by user ID on the backend

## Troubleshooting

### Common Issues

#### Authentication Not Working
- Verify that `BETTER_AUTH_SECRET` matches between frontend and backend
- Check that `NEXT_PUBLIC_BETTER_AUTH_URL` points to the running backend
- Ensure CORS is properly configured in the backend

#### API Requests Failing
- Confirm the `NEXT_PUBLIC_API_BASE_URL` is correctly set
- Verify the backend API is running and accessible
- Check browser console for network errors

#### Protected Routes Not Redirecting
- Ensure the protected route component is properly implemented
- Verify authentication state is correctly checked
- Check that the redirect URL is properly configured

## Next Steps
1. Implement additional UI enhancements
2. Add more comprehensive error handling
3. Implement loading states and user feedback
4. Add automated tests for components and services