import React from 'react';
import { VisualMapGrid } from '../components/map/VisualMapGrid';
import { MapPin, Layers } from 'lucide-react';

export const ParkingMap = ({ onOpenExitModal }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            Visual Live Parking Map
          </h2>
          <p className="text-xs text-app-subtext">Interactive 2D space allocation map across facility zones</p>
        </div>
      </div>

      <VisualMapGrid onOpenExitModal={onOpenExitModal} />
    </div>
  );
};
