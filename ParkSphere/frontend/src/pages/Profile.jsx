import React from 'react';
import { GlassCard } from '../components/common/GlassCard';
import { useAuth } from '../context/AuthContext';
import { User, Mail, ShieldCheck, Phone, MapPin } from 'lucide-react';

export const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            User Profile Settings
          </h2>
          <p className="text-xs text-app-subtext">Manage account credentials and role access settings</p>
        </div>
      </div>

      <GlassCard className="p-8 space-y-6">
        <div className="flex items-center gap-6 pb-6 border-b border-app-border dark:border-app-darkBorder">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
            alt="Avatar"
            className="w-20 h-20 rounded-full object-cover border-4 border-ocean shadow-saas"
          />
          <div>
            <h3 className="text-xl font-extrabold text-app-text dark:text-white">{user?.name}</h3>
            <p className="text-xs text-app-subtext">{user?.email}</p>
            <span className="inline-block mt-2 px-3 py-1 bg-ocean text-white rounded-lg text-xs font-bold">
              Role: {user?.role}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-app-bg dark:bg-app-darkBg rounded-2xl border border-app-border space-y-1">
            <span className="text-app-subtext">Account Status</span>
            <p className="font-bold text-emerald-600">Active Verified</p>
          </div>
          <div className="p-4 bg-app-bg dark:bg-app-darkBg rounded-2xl border border-app-border space-y-1">
            <span className="text-app-subtext">Facility Location</span>
            <p className="font-bold text-app-text dark:text-gray-200">Terminal 1 Main Facility</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
