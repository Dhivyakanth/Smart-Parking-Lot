import React from 'react';
import { ParkingHeatmap } from '../components/heatmap/ParkingHeatmap';

export const Heatmap = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            Parking Utilization Heatmap
          </h2>
          <p className="text-xs text-app-subtext">Density mapping of most and least utilized parking zones</p>
        </div>
      </div>

      <ParkingHeatmap />
    </div>
  );
};
