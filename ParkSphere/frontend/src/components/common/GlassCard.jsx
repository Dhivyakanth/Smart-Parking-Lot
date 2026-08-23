import React from 'react';

export const GlassCard = ({ children, className = '', hoverEffect = true, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white/85 dark:bg-app-darkCard/90 
        backdrop-blur-md 
        border border-app-border dark:border-app-darkBorder 
        rounded-2xl p-6 
        shadow-saas
        transition-all duration-300
        ${hoverEffect ? 'hover:shadow-saas-lg hover:-translate-y-0.5' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
