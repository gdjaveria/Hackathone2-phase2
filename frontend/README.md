# Todo App Frontend

A secure todo application with authentication built with Next.js, TypeScript, and Tailwind CSS.

## Features

- User authentication (sign up, sign in, sign out)
- Task management (create, read, update, delete, toggle completion)
- Responsive design for mobile and desktop
- Real-time feedback (loading states, success/error toasts)
- JWT token management for secure API communication
- Protected routes that redirect to login when unauthorized

## Tech Stack

- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **HTTP Client**: Axios
- **State Management**: React Hooks

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- Access to the backend API (running on http://localhost:8000 by default)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables by copying `.env.example` to `.env.local` and updating the values:
   ```env
   # Backend API base URL
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000  # Adjust to your backend URL

   # NextAuth configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-super-secret-jwt-token-here-change-me
   ```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Project Structure

```
frontend/
├── app/                    # Next.js App Router pages
│   ├── (auth)/             # Authentication-related pages
│   │   ├── signup/page.tsx
│   │   ├── signin/page.tsx
│   │   └── layout.tsx
│   ├── dashboard/          # Protected dashboard area
│   │   ├── page.tsx
│   │   └── layout.tsx
│   ├── globals.css         # Global styles with Tailwind
│   └── layout.tsx          # Root layout
├── src/
│   ├── components/         # Reusable UI components
│   ├── services/           # API and business logic
│   ├── hooks/              # Custom React hooks
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Utility functions
├── public/
├── package.json
└── README.md
```

## Key Components

- **AuthProvider**: Manages authentication state using NextAuth.js
- **API Client**: HTTP client with auth interceptor for automatic JWT token inclusion
- **Auth Service**: Authentication logic (sign up, sign in, sign out)
- **Task Service**: Task CRUD operations
- **Custom Hooks**: useAuth and useTasks for managing authentication and task state
- **ProtectedRoute**: Component to protect routes that require authentication

## API Integration

The frontend communicates with the backend API as specified in the API contract. All authenticated requests automatically include the JWT token in the Authorization header.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License.
