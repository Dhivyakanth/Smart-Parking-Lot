import React from 'react';
import { Flame, Info } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { useParking } from '../../context/ParkingContext';
import { generateHeatmapAnalytics } from '../../services/aiEngine';

export const ParkingHeatmap = () => {
  const { slots } = useParking();
  const heatmapData = generateHeatmapAnalytics(slots);

  return (
    <GlassCard className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-terracotta/10 text-terracotta rounded-2xl">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-app-text dark:text-white">
              Visual Parking Density Heatmap
            </h3>
            <p className="text-xs text-app-subtext">Real-time zone space utilization & demand distribution</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-app-subtext">
          <span>Low Density</span>
          <div className="flex h-3 w-28 rounded-full overflow-hidden border border-app-border">
            <span className="flex-1 bg-[#6E8E99]" />
            <span className="flex-1 bg-[#B7C8D1]" />
            <span className="flex-1 bg-[#C2A392]" />
            <span className="flex-1 bg-[#B48767]" />
          </div>
          <span>Peak Hotspot</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {heatmapData.map((zone) => (
          <div
            key={zone.zone}
            className="p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden"
            style={{
              borderColor: zone.colorToken,
              backgroundColor: `${zone.colorToken}15`
            }}
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-extrabold text-sm text-app-text dark:text-white">{zone.zone}</h4>
                <p className="text-[11px] text-app-subtext">
                  {zone.occupiedSlots + zone.reservedSlots} / {zone.totalSlots} Slots Busy
                </p>
              </div>

              <span
                className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase text-white shadow-sm"
                style={{ backgroundColor: zone.colorToken }}
              >
                {zone.intensity}
              </span>
            </div>

            {/* Density Progress Meter */}
            <div className="space-y-1.5 mt-4">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-app-subtext">Utilization:</span>
                <span style={{ color: zone.colorToken }}>{zone.utilizationPercentage}%</span>
              </div>

              <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-500 rounded-full"
                  style={{
                    width: `${zone.utilizationPercentage}%`,
                    backgroundColor: zone.colorToken
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
