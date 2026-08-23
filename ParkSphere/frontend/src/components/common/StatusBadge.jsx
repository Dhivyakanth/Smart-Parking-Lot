import React from 'react';

export const StatusBadge = ({ status }) => {
  let bgColor = '#6E8E99';
  let textColor = '#FFFFFF';
  let pulse = false;

  switch (status) {
    case 'Available':
      bgColor = '#6E8E99';
      pulse = true;
      break;
    case 'Occupied':
      bgColor = '#B48767';
      break;
    case 'Reserved':
      bgColor = '#C2A392';
      break;
    case 'Maintenance':
      bgColor = '#D4CCC1';
      textColor = '#2F2F2F';
      break;
    default:
      bgColor = '#B7C8D1';
      textColor = '#2F2F2F';
  }

  return (
    <span 
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm transition-all duration-300 ${pulse ? 'pulse-available' : ''}`}
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80 animate-pulse" />
      {status}
    </span>
  );
};
