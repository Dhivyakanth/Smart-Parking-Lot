import React from 'react';

export const SkeletonLoader = ({ count = 3, height = 'h-24' }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {Array.from({ length: count }).map((_, idx) => (
        <div 
          key={idx} 
          className={`bg-gray-200 dark:bg-gray-700/50 animate-pulse rounded-2xl ${height} w-full border border-app-border dark:border-app-darkBorder`}
        />
      ))}
    </div>
  );
};
