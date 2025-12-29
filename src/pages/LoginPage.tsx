import React, { useState } from 'react';
import { User } from '../types';
import { mockUsers, mockLearners } from '../data/mockData';
import { BookOpen, Users, GraduationCap } from 'lucide-react';
import alsLogo from 'figma:asset/5e2d35f70ec0a59f1c78e669cafa82c7d754ae3c.png';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [loginMode, setLoginMode] = useState<'staff' | 'learner'>('staff');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');

  const handleStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = mockUsers.find((u) => u.username === username);

    if (!user) {
      setError('Invalid username or password');
      return;
    }

    // In a real app, you would verify password here
    // For demo purposes, accepting any password
    onLogin(user);
  };

  const handleLearnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Find learner by exact name match (case-insensitive)
    const learner = mockLearners.find(
      (l) => l.name.toLowerCase() === fullName.trim().toLowerCase()
    );

    if (!learner) {
      setError('Name not found. Please check your spelling or contact your teacher.');
      return;
    }

    // Check if learner is enrolled
    if (learner.enrollmentStatus !== 'Enrolled') {
      setError('Your enrollment is not active. Please contact your teacher.');
      return;
    }

    // Create a user object for the learner
    const learnerUser: User = {
      id: learner.id,
      name: learner.name,
      role: 'learner',
      classId: learner.classId,
    };

    onLogin(learnerUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          {/* ALS Official Logo */}
          <div className="flex justify-center mb-4">
            <img 
              src={alsLogo} 
              alt="Alternative Learning System Logo" 
              className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
            />
          </div>
          <h1 className="text-gray-900 mb-2">ALS Learning Management System</h1>
          <p className="text-gray-600">Sign in to continue</p>
        </div>

        {/* Login Mode Toggle */}
        <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setLoginMode('staff');
              setError('');
              setFullName('');
            }}
            className={`flex-1 py-3 px-4 rounded-md transition-all flex items-center justify-center gap-2 ${
              loginMode === 'staff'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Staff Login</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setLoginMode('learner');
              setError('');
              setUsername('');
              setPassword('');
            }}
            className={`flex-1 py-3 px-4 rounded-md transition-all flex items-center justify-center gap-2 ${
              loginMode === 'learner'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <GraduationCap className="w-5 h-5" />
            <span>Learner Login</span>
          </button>
        </div>

        {/* Staff Login Form */}
        {loginMode === 'staff' && (
          <form onSubmit={handleStaffSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-gray-700 mb-2">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                placeholder="Enter your username"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                placeholder="Enter your password"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-800 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
            >
              Login as Staff
            </button>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900 mb-2">Demo Credentials:</p>
              <p className="text-xs text-blue-800">Coordinator: <strong>coordinator</strong></p>
              <p className="text-xs text-blue-800">Teacher: <strong>teacher1</strong></p>
              <p className="text-xs text-blue-800">Volunteer: <strong>volunteer1</strong></p>
              <p className="text-xs text-blue-600 mt-2">Password: any</p>
            </div>
          </form>
        )}

        {/* Learner Login Form */}
        {loginMode === 'learner' && (
          <form onSubmit={handleLearnerSubmit} className="space-y-6">
            <div>
              <label htmlFor="fullName" className="block text-gray-700 mb-2">
                Your Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white"
                placeholder="Enter your full name"
                required
                autoFocus
                autoComplete="off"
              />
              <p className="text-sm text-gray-500 mt-2">
                Type your name exactly as registered in the system
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-800 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-accent text-white rounded-lg hover:bg-green-700 transition-colors shadow-md"
            >
              Login as Learner
            </button>

            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-900 mb-2">
                <strong>Learners:</strong> No password needed!
              </p>
              <p className="text-xs text-green-800">
                Just type your full name to access your learning portal.
              </p>
              <p className="text-xs text-green-700 mt-2">
                Example names: Pedro Martinez, Sofia Garcia, Miguel Torres
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}