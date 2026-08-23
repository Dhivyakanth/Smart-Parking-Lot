import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Car, 
  MapPin, 
  History, 
  CalendarCheck, 
  BarChart3, 
  Sparkles, 
  Flame, 
  Zap, 
  Settings, 
  ShieldCheck,
  UserCheck,
  PlusCircle,
  Clock
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const { user, switchRole, isAdmin } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Vehicle Entry', path: '/entry', icon: PlusCircle },
    { name: 'Active Vehicles', path: '/active', icon: Clock },
    { name: 'Live Parking Map', path: '/map', icon: MapPin },
    { name: 'Parking History', path: '/history', icon: History },
    { name: 'Reservations', path: '/reservations', icon: CalendarCheck },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'AI Prediction', path: '/ai-prediction', icon: Sparkles },
    { name: 'Parking Heatmap', path: '/heatmap', icon: Flame },
    { name: 'EV Charging', path: '/ev-charging', icon: Zap },
    { name: 'Admin Settings', path: '/settings', icon: Settings }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 bottom-0 left-0 z-50
        w-64 bg-sidebar-gradient text-white
        flex flex-col justify-between
        shadow-2xl transition-transform duration-300 ease-in-out
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Top Logo */}
        <div>
          <div className="p-6 flex items-center gap-3 border-b border-white/20">
            <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-2xl shadow-inner border border-white/30">
              <Car className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="font-extrabold text-xl tracking-tight leading-none text-white drop-shadow-sm">
                ParkSphere <span className="text-sand font-black text-sm uppercase px-1.5 py-0.5 rounded bg-white/20">AI</span>
              </h1>
              <p className="text-[11px] text-white/80 font-medium tracking-wide mt-1">
                Enterprise Parking SaaS
              </p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-220px)] custom-scrollbar">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3.5 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200
                  ${isActive 
                    ? 'bg-white text-ocean-700 shadow-saas font-bold translate-x-1' 
                    : 'text-white/90 hover:bg-white/15 hover:text-white'}
                `}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Role Switcher & User Profile */}
        <div className="p-4 border-t border-white/20 bg-black/10 backdrop-blur-sm">
          {/* Quick Role Switcher Banner */}
          <div className="mb-3 p-2.5 bg-white/15 rounded-xl border border-white/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isAdmin ? (
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
              ) : (
                <UserCheck className="w-4 h-4 text-amber-300" />
              )}
              <span className="text-xs font-bold text-white tracking-wide">
                {user?.role || 'Operator'} Role
              </span>
            </div>
            <button
              onClick={() => switchRole(isAdmin ? 'Operator' : 'Admin')}
              className="text-[10px] font-extrabold uppercase px-2 py-1 bg-white text-ocean-700 rounded-lg hover:bg-terracotta hover:text-white transition-colors shadow-sm"
              title="Switch user role mode"
            >
              Switch
            </button>
          </div>

          {/* User Footer */}
          <div className="flex items-center gap-3">
            <img 
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} 
              alt="User Avatar"
              className="w-9 h-9 rounded-full object-cover border-2 border-white/40 shadow-sm" 
            />
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate">{user?.name || 'Operator User'}</p>
              <p className="text-[10px] text-white/70 truncate">{user?.email || 'admin@parksphere.ai'}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
