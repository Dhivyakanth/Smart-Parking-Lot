import React from 'react';
import { GlassCard } from './GlassCard';

export const StatCard = ({ title, value, subtext, icon: Icon, color = '#6E8E99', trend }) => {
  return (
    <GlassCard className="relative overflow-hidden group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-app-subtext dark:text-gray-400">
            {title}
          </p>
          <h3 className="text-2xl lg:text-3xl font-extrabold mt-2 text-app-text dark:text-white tracking-tight">
            {value}
          </h3>
          {subtext && (
            <p className="text-xs mt-1.5 font-medium text-app-subtext dark:text-gray-400 flex items-center gap-1">
              {trend && (
                <span className={trend.startsWith('+') ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
                  {trend}
                </span>
              )}
              <span>{subtext}</span>
            </p>
          )}
        </div>
        
        {Icon && (
          <div 
            className="p-3.5 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-sm"
            style={{ backgroundColor: `${color}15`, color: color }}
          >
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>

      {/* Subtle Bottom Accent Line */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1 transition-opacity duration-300 opacity-60 group-hover:opacity-100"
        style={{ backgroundColor: color }}
      />
    </GlassCard>
  );
};
