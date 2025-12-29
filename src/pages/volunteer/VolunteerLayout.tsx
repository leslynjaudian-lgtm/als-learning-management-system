import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { GraduationCap, Users, FileText, LogOut, BookOpen } from 'lucide-react';
import { User } from '../../App';
import alsLogo from 'figma:asset/5e2d35f70ec0a59f1c78e669cafa82c7d754ae3c.png';

interface VolunteerLayoutProps {
  user: User;
  onLogout: () => void;
}

export default function VolunteerLayout({ user, onLogout }: VolunteerLayoutProps) {
  const location = useLocation();

  const navItems = [
    { path: '/volunteer', label: 'Dashboard', icon: GraduationCap },
    { path: '/volunteer/classes', label: 'My Classes', icon: BookOpen },
    { path: '/volunteer/reports', label: 'Reports', icon: FileText },
  ];

  const isActive = (path: string) => {
    if (path === '/volunteer') {
      return location.pathname === '/volunteer';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* ALS Official Logo */}
              <img 
                src={alsLogo} 
                alt="Alternative Learning System Logo" 
                className="w-12 h-12 object-contain"
              />
              <div>
                <h1 className="text-gray-900">ALS Learning Management System</h1>
                <p className="text-sm text-gray-600">Volunteer Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-600">Volunteer</p>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-73px)]">
          <nav className="p-4">
            <ul className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        active
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}