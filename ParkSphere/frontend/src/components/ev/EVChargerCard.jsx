import React from 'react';
import { Zap, BatteryCharging, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';

export const EVChargerCard = ({ station, onToggleSession }) => {
  const isCharging = station.status === 'Charging';
  const isAvailable = station.status === 'Available';

  return (
    <GlassCard className="flex flex-col justify-between h-56 relative overflow-hidden group">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl ${isCharging ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30' : 'bg-ocean/10 text-ocean'}`}>
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-app-text dark:text-white">{station.chargerId}</h4>
              <p className="text-[11px] text-app-subtext">{station.slotNumber} • {station.powerKw}kW</p>
            </div>
          </div>

          <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
            isCharging ? 'bg-amber-500 text-white animate-pulse' : isAvailable ? 'bg-ocean text-white' : 'bg-gray-300 text-gray-700'
          }`}>
            {station.status}
          </span>
        </div>

        {/* Meter Info */}
        <div className="mt-4 p-3 bg-app-bg dark:bg-app-darkBg rounded-2xl border border-app-border dark:border-app-darkBorder space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-app-subtext">Active Vehicle:</span>
            <span className="font-bold text-app-text dark:text-gray-200">
              {station.activeVehicleNumber || 'None Connected'}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-app-subtext">Energy Delivered:</span>
            <span className="font-bold text-ocean">
              {station.energyDeliveredKwh} kWh
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-app-subtext">Tariff Rate:</span>
            <span className="font-bold text-terracotta">
              ₹{station.tariffPerKwh}/kWh
            </span>
          </div>
        </div>
      </div>

      <div className="pt-3">
        <button
          onClick={() => onToggleSession(station.chargerId)}
          className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm ${
            isCharging 
              ? 'bg-red-500 hover:bg-red-600 text-white' 
              : 'bg-ocean hover:bg-terracotta text-white'
          }`}
        >
          {isCharging ? (
            <>
              <BatteryCharging className="w-4 h-4" />
              <span>Stop Session & Unplug</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Start Fast Charge</span>
            </>
          )}
        </button>
      </div>
    </GlassCard>
  );
};
