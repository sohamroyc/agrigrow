import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ScanText, MessageSquare, Users, Landmark } from 'lucide-react';
import '../App.css';

const navItems = [
  { path: '/dashboard', label: 'Home', icon: Home },
  { path: '/scan', label: 'Scan', icon: ScanText },
  { path: '/chat', label: 'Ask AI', icon: MessageSquare },
  { path: '/community', label: 'Community', icon: Users },
  { path: '/schemes', label: 'Schemes', icon: Landmark }
];

export default function Navigation() {
  return (
    <>
      <nav className="nav-sidebar">
        <div className="nav-header">
          <div className="nav-logo-box">A</div>
          <h1 className="nav-title">AgriGrow AI</h1>
        </div>
        
        <div className="nav-menu">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <item.icon size={22} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <nav className="nav-bottom-bar">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `bottom-link ${isActive ? 'active' : ''}`}
          >
            <item.icon size={24} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
