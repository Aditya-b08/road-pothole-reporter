import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Camera, Map as MapIcon, List, AlertTriangle, LogOut, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/report', icon: Camera, label: 'Report' },
    { path: '/map', icon: MapIcon, label: 'Map' },
    { path: '/my-reports', icon: List, label: 'My Reports' },
  ];

  if (!user) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 px-4 py-2 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="bg-road-yellow p-1.5 rounded-lg">
              <AlertTriangle size={20} className="text-road-black" />
            </div>
            <span className="tracking-tight">Road Pothole Reporter</span>
          </div>
          
          <div className="h-6 w-px bg-neutral-200 mx-2" />
          
          <div className="flex items-center gap-2">
            {user.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || ''} className="w-8 h-8 rounded-full border border-neutral-200" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center border border-neutral-200">
                <UserIcon size={16} className="text-neutral-400" />
              </div>
            )}
            <span className="text-sm font-bold text-neutral-700 truncate max-w-[120px]">
              {user.displayName?.split(' ')[0]}
            </span>
            <button
              onClick={logout}
              className="p-2 text-neutral-400 hover:text-red-500 transition-colors"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>

        <div className="flex justify-around w-full md:w-auto md:gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col md:flex-row items-center gap-1 p-2 rounded-xl transition-colors relative ${
                  isActive
                    ? 'text-road-black font-semibold'
                    : 'text-neutral-500 hover:text-road-black'
                }`}
              >
                <div className={`p-1.5 rounded-lg ${isActive ? 'bg-road-yellow' : ''}`}>
                  <Icon size={20} />
                </div>
                <span className="text-[10px] md:text-sm uppercase tracking-wider font-medium">
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-road-yellow hidden md:block"
                  />
                )}
              </Link>
            );
          })}
          
          {/* Mobile Logout */}
          <button
            onClick={logout}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-neutral-500 md:hidden"
          >
            <div className="p-1.5">
              <LogOut size={20} />
            </div>
            <span className="text-[10px] uppercase tracking-wider font-medium">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
