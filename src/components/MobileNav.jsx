import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ScanLine, Users, MessageSquare, Landmark } from 'lucide-react';

const items = [
  { path: '/dashboard', label: 'Home', icon: Home },
  { path: '/scan', label: 'Scan', icon: ScanLine },
  { path: '/community', label: 'Community', icon: Users },
  { path: '/chat', label: 'Chat', icon: MessageSquare },
  { path: '/schemes', label: 'Schemes', icon: Landmark },
];

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur border-t border-gray-100 z-30 safe-area-bottom">
      <div className="flex justify-around py-2">
        {items.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all ${
                isActive ? 'text-green-700' : 'text-gray-400'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-green-100' : ''}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-semibold">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
