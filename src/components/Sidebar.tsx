import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  UserCheck, 
  UserPlus, 
  FileText, 
  ClipboardCheck,
  LogOut 
} from 'lucide-react';
import { UserRole } from '../types';
import alsLogo from 'figma:asset/5e2d35f70ec0a59f1c78e669cafa82c7d754ae3c.png';

interface SidebarProps {
  role: UserRole;
  userName: string;
  onLogout: () => void;
}

interface MenuItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

export function Sidebar({ role, userName, onLogout }: SidebarProps) {
  const location = useLocation();

  const getMenuItems = (): MenuItem[] => {
    const baseMenus: Record<Exclude<UserRole, 'learner'>, MenuItem[]> = {
      coordinator: [
        { path: '/coordinator', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
        { path: '/coordinator/classes', label: 'Classes', icon: <BookOpen className="w-5 h-5" /> },
        { path: '/coordinator/learners', label: 'Learners', icon: <Users className="w-5 h-5" /> },
        { path: '/coordinator/teachers', label: 'Teachers', icon: <UserCheck className="w-5 h-5" /> },
        { path: '/coordinator/volunteers', label: 'Volunteers', icon: <UserPlus className="w-5 h-5" /> },
        { path: '/coordinator/reports', label: 'Reports', icon: <FileText className="w-5 h-5" /> },
      ],
      teacher: [
        { path: '/teacher', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
        { path: '/teacher/classes', label: 'My Classes', icon: <BookOpen className="w-5 h-5" /> },
        { path: '/teacher/learners', label: 'Learners', icon: <Users className="w-5 h-5" /> },
        { path: '/teacher/reports', label: 'Reports', icon: <FileText className="w-5 h-5" /> },
      ],
      volunteer: [
        { path: '/volunteer', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
        { path: '/volunteer/classes', label: 'Assigned Classes', icon: <BookOpen className="w-5 h-5" /> },
        { path: '/volunteer/reports', label: 'Reports', icon: <FileText className="w-5 h-5" /> },
      ],
    };

    return baseMenus[role as Exclude<UserRole, 'learner'>] || [];
  };

  const menuItems = getMenuItems();

  return (
    <div className="w-64 bg-slate-800 text-slate-100 h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-slate-700">
        {/* ALS Official Logo */}
        <div className="flex justify-center mb-3">
          <img 
            src={alsLogo} 
            alt="Alternative Learning System Logo" 
            className="w-16 h-16 object-contain"
          />
        </div>
        <h1 className="text-xl text-white mb-1 text-center">ALS LMS</h1>
        <p className="text-sm text-slate-400">{userName}</p>
        <p className="text-xs text-slate-500 capitalize">{role}</p>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}