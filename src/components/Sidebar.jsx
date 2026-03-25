import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, ScanLine, Lightbulb, Landmark, Users, MessageSquare, User, LogOut, X } from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: Home },
  { path: '/scan', label: 'Crop Scan', icon: ScanLine },
  { path: '/recommend', label: 'Recommendations', icon: Lightbulb },
  { path: '/schemes', label: 'Gov. Schemes', icon: Landmark },
  { path: '/community', label: 'Community', icon: Users },
  { path: '/chat', label: 'AI Chatbot', icon: MessageSquare },
  { path: '/profile', label: 'My Profile', icon: User },
];

export default function Sidebar({ mobile, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <aside className={`
      ${mobile ? 'w-72' : 'hidden md:flex w-64 lg:w-72'}
      flex-col h-full bg-white border-r border-gray-100 shadow-sm flex-shrink-0
    `}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-green-700 flex items-center justify-center shadow">
            <span className="text-base font-extrabold text-lime-300">A</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-green-800 leading-tight">AgriGrow AI</h1>
            <p className="text-xs text-gray-400">Smart Farming Platform</p>
          </div>
        </div>
        {mobile && (
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        )}
      </div>

      {/* User pill */}
      {user && (
        <div className="mx-4 mt-4 px-3 py-2.5 bg-green-50 rounded-xl flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-green-200 flex items-center justify-center text-green-800 font-bold text-sm flex-shrink-0">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-green-900 text-sm truncate">{user.name}</p>
            <p className="text-xs text-green-600 truncate">{user.location?.state || 'Farmer'}</p>
          </div>
        </div>
      )}

      {/* Nav Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={mobile ? onClose : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-green-700 text-white shadow-md shadow-green-200'
                  : 'text-gray-600 hover:bg-green-50 hover:text-green-800'
              }`
            }
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
