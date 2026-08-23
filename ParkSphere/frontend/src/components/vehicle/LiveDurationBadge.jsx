import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { calculateFee } from '../../utils/feeCalculator';

export const LiveDurationBadge = ({ entryTime, vehicleType, showFee = true }) => {
  const [ticker, setTicker] = useState(() => calculateFee({ vehicleType, entryTime }));

  useEffect(() => {
    const interval = setInterval(() => {
      setTicker(calculateFee({ vehicleType, entryTime }));
    }, 1000);

    return () => clearInterval(interval);
  }, [entryTime, vehicleType]);

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-xl text-xs font-bold ${ticker.isOverstayed ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 border border-red-300' : 'bg-ocean/10 text-ocean dark:bg-ocean/20 dark:text-mist-light'}`}>
      <Clock className="w-3.5 h-3.5 animate-spin-slow" />
      <span>{ticker.durationFormatted}</span>
      {showFee && (
        <span className="font-extrabold text-terracotta border-l border-current/30 pl-2">
          ₹{ticker.totalFee}
        </span>
      )}
    </div>
  );
};
