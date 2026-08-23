import React from 'react';
import { OccupancyPredictor } from '../components/ai/OccupancyPredictor';

export const AIPrediction = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            AI Parking Prediction & Dynamic Rate Advisory
          </h2>
          <p className="text-xs text-app-subtext">Automated occupancy forecasting, peak congestion intervals, and dynamic pricing suggestions</p>
        </div>
      </div>

      <OccupancyPredictor />
    </div>
  );
};
