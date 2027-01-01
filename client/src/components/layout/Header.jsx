import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Search, Bell, UserCheck } from 'lucide-react';

const routeTitleMap = {
  '/dashboard': 'Dashboard',
  '/profile': 'My Master Profile',
  '/portfolios': 'My Portfolios',
  '/editor': 'Visual Portfolio Editor',
  '/resume': 'Resume Manager & AI Extractor',
  '/ai': 'AI Assistant & Copilot',
  '/github': 'GitHub Integration',
  '/analytics': 'Portfolio Analytics',
  '/settings': 'Account & System Settings',
};

const Header = ({ setMobileOpen }) => {
  const location = useLocation();
  const currentTitle = routeTitleMap[location.pathname] || 'ProFolio AI';

  return (
    <header className="sticky top-0 z-30 h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between">
      {/* Left: Mobile Toggle & Page Title */}
      <div className="flex items-center space-x-4">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-100">{currentTitle}</h1>
          <p className="text-xs text-slate-400 hidden sm:block">ProFolio AI Platform Workspace</p>
        </div>
      </div>

      {/* Right: Search, Notifications & Profile */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Search Placeholder */}
        <div className="relative hidden md:block w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search portfolios, skills..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
            readOnly
          />
        </div>

        {/* Notification Bell */}
        <button
          type="button"
          className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800/60"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500 ring-4 ring-slate-900" />
        </button>

        {/* User Profile Avatar */}
        <div className="flex items-center space-x-3 border-l border-slate-800 pl-3 sm:pl-4">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-slate-800 to-slate-700 border border-slate-700 flex items-center justify-center text-slate-300">
            <UserCheck className="w-4 h-4 text-blue-400" />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-semibold text-slate-200">Alex Developer</p>
            <p className="text-[10px] text-slate-500">Pro Developer</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
