import React from 'react';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
export default function Profile() {
  const {
    isAuthenticated,
    user
  } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/auth" />;
  }
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <main className="container mx-auto px-4 pt-24 pb-12">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Profile
        </h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <span className="text-xl font-bold text-blue-600 dark:text-blue-300">
                {user?.firstName.charAt(0)}
                {user?.lastName.charAt(0)}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {user?.firstName} {user?.lastName}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">{user?.email}</p>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <p className="text-gray-600 dark:text-gray-300 mb-2">
              <span className="font-medium">Role:</span> {user?.role}
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              <span className="font-medium">Location:</span> {user?.location}
            </p>
          </div>
        </div>
      </main>
    </div>;
}