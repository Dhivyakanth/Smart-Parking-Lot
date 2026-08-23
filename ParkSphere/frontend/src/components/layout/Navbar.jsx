import React, { useState } from 'react';
import { 
  Menu, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Plus, 
  LogOut, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useParking } from '../../context/ParkingContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Navbar = ({ setMobileOpen, onOpenNotificationDrawer, onOpenEntryModal, onOpenExitModal }) => {
  const { darkMode, toggleDarkMode } = useTheme();
  const { notifications } = useParking();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/history?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-app-darkCard/80 backdrop-blur-md border-b border-app-border dark:border-app-darkBorder px-4 lg:px-8 py-3.5 flex items-center justify-between transition-colors">
      {/* Left: Mobile Menu Toggle & Global Search */}
      <div className="flex items-center gap-3 lg:gap-6 flex-1">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 text-app-subtext hover:text-ocean dark:text-gray-300 lg:hidden rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md hidden sm:block">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search vehicle #, owner, slot, or receipt ID..."
            className="w-full pl-10 pr-4 py-2 bg-app-bg dark:bg-app-darkBg text-app-text dark:text-white rounded-xl border border-app-border dark:border-app-darkBorder text-xs font-medium focus:outline-none focus:ring-2 focus:ring-ocean/40 transition-all placeholder:text-gray-400"
          />
        </form>
      </div>

      {/* Right Actions & Utilities */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Quick Action: New Entry */}
        <button
          onClick={onOpenEntryModal}
          className="hidden md:flex items-center gap-1.5 px-3.5 py-2 bg-ocean text-white rounded-xl text-xs font-bold shadow-sm hover:bg-terracotta transition-all duration-200"
        >
          <Plus className="w-4 h-4" />
          <span>Vehicle Entry</span>
        </button>

        {/* Quick Action: Process Exit */}
        <button
          onClick={onOpenExitModal}
          className="hidden md:flex items-center gap-1.5 px-3.5 py-2 bg-mist-dark dark:bg-gray-700 text-app-text dark:text-white rounded-xl text-xs font-bold hover:bg-sand transition-all duration-200"
        >
          <ArrowUpRight className="w-4 h-4 text-terracotta" />
          <span>Vehicle Exit</span>
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2.5 text-gray-600 dark:text-gray-300 hover:text-ocean dark:hover:text-ocean rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notification Bell */}
        <button
          onClick={onOpenNotificationDrawer}
          className="relative p-2.5 text-gray-600 dark:text-gray-300 hover:text-ocean dark:hover:text-ocean rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-terracotta text-white font-extrabold text-[10px] rounded-full flex items-center justify-center animate-bounce shadow-sm">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Logout */}
        <button
          onClick={logout}
          className="p-2.5 text-gray-400 hover:text-red-500 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
          title="Logout"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
