import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Sidebar } from '../../components/Sidebar';
import { User } from '../../types';

interface CoordinatorLayoutProps {
  user: User;
  onLogout: () => void;
}

export default function CoordinatorLayout({ user, onLogout }: CoordinatorLayoutProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role={user.role} userName={user.name} onLogout={handleLogout} />
      <main className="flex-1 ml-64 overflow-y-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
