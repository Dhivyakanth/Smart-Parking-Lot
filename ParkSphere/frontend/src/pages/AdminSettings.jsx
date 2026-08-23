import React, { useState } from 'react';
import { GlassCard } from '../components/common/GlassCard';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { VEHICLE_RATES } from '../utils/feeCalculator';
import { Settings, ShieldCheck, UserCheck, RefreshCw, Sun, Moon, Database } from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminSettings = () => {
  const { user, switchRole, isAdmin } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  const [rates, setRates] = useState(VEHICLE_RATES);

  const handleRateChange = (type, newRate) => {
    setRates(prev => ({
      ...prev,
      [type]: { ...prev[type], rate: Number(newRate) }
    }));
    toast.success(`Updated ${type} hourly rate to ₹${newRate}/hr`);
  };

  const handleResetData = () => {
    if (window.confirm('Reset local storage to fresh seed data?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            Admin Panel & System Settings
          </h2>
          <p className="text-xs text-app-subtext">Manage pricing rates, user roles, system configuration, and seed data</p>
        </div>
      </div>

      {/* Role & Access Info Banner */}
      <GlassCard className="flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-ocean/10 text-ocean rounded-2xl">
            {isAdmin ? <ShieldCheck className="w-8 h-8" /> : <UserCheck className="w-8 h-8" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-base text-app-text dark:text-white">{user?.name}</h3>
              <span className="px-2.5 py-0.5 bg-ocean text-white rounded text-[10px] font-black uppercase">
                {user?.role}
              </span>
            </div>
            <p className="text-xs text-app-subtext mt-0.5">
              {isAdmin ? 'Full System Administrative Privileges' : 'Operator Gate Console & Vehicle Entry Mode'}
            </p>
          </div>
        </div>

        <button
          onClick={() => switchRole(isAdmin ? 'Operator' : 'Admin')}
          className="px-4 py-2 bg-ocean text-white font-bold text-xs rounded-xl hover:bg-terracotta transition-colors shadow-sm"
        >
          Switch Role to {isAdmin ? 'Operator' : 'Admin'}
        </button>
      </GlassCard>

      {/* Hourly Rate Configuration */}
      <GlassCard className="space-y-4">
        <h3 className="font-extrabold text-base text-app-text dark:text-white">
          Parking Tariff & Rate Structure Configuration
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(rates).map(([type, item]) => (
            <div key={type} className="p-4 bg-app-bg dark:bg-app-darkBg rounded-2xl border border-app-border dark:border-app-darkBorder space-y-2">
              <span className="text-xs font-bold text-app-subtext">{item.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-app-text dark:text-white">₹</span>
                <input
                  type="number"
                  value={item.rate}
                  disabled={!isAdmin}
                  onChange={(e) => handleRateChange(type, e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-app-darkCard border border-app-border text-sm font-black text-ocean"
                />
                <span className="text-xs text-app-subtext">/hr</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* System Preferences */}
      <GlassCard className="space-y-4">
        <h3 className="font-extrabold text-base text-app-text dark:text-white">
          System Preferences & Maintenance
        </h3>

        <div className="flex items-center justify-between p-4 bg-app-bg dark:bg-app-darkBg rounded-2xl border border-app-border dark:border-app-darkBorder">
          <div>
            <h4 className="font-bold text-xs text-app-text dark:text-white">Interface Theme Mode</h4>
            <p className="text-[11px] text-app-subtext">Toggle Dark / Light appearance mode</p>
          </div>
          <button
            onClick={toggleDarkMode}
            className="p-2.5 bg-white dark:bg-app-darkCard border border-app-border rounded-xl font-bold text-xs flex items-center gap-2"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            <span>{darkMode ? 'Dark Theme' : 'Light Theme'}</span>
          </button>
        </div>

        <div className="flex items-center justify-between p-4 bg-red-50/50 dark:bg-red-950/20 rounded-2xl border border-red-200 dark:border-red-900/40">
          <div>
            <h4 className="font-bold text-xs text-red-700 dark:text-red-300">Reset Local Storage & Reseed Data</h4>
            <p className="text-[11px] text-red-600/80 dark:text-red-400">Restore factory sample slots, active vehicles, history & alerts</p>
          </div>
          <button
            onClick={handleResetData}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-sm transition-colors"
          >
            <Database className="w-4 h-4" />
            <span>Reset Demo Store</span>
          </button>
        </div>
      </GlassCard>
    </div>
  );
};
