import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 font-sans">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6">
            Organize Your Life with <span className="text-blue-600">TodoMaster</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            The most intuitive and feature-rich todo application to boost your productivity and manage your tasks efficiently.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/signup" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Sign Up
            </Link>
            <Link 
              href="/signin" 
              className="bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-bold py-3 px-8 rounded-full text-lg border border-gray-300 dark:border-gray-600 transition-all shadow-lg"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">Powerful Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 dark:bg-gray-700 p-8 rounded-xl shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="text-blue-500 text-4xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">Task Management</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Create, edit, and organize your tasks with ease. Set priorities and deadlines to stay on track.
              </p>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-700 p-8 rounded-xl shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="text-blue-500 text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">Secure Authentication</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Protect your data with secure authentication. Your tasks are private and encrypted.
              </p>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-700 p-8 rounded-xl shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="text-blue-500 text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">Progress Tracking</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Visualize your productivity with insightful analytics and progress reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Productivity?</h2>
          <p className="text-xl mb-10 opacity-90">
            Join thousands of users who have revolutionized their task management with TodoMaster.
          </p>
          <Link 
            href="/signup" 
            className="inline-block bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
}
