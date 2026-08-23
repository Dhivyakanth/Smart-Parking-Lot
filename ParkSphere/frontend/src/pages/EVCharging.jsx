import React, { useState } from 'react';
import { GlassCard } from '../components/common/GlassCard';
import { useParking } from '../context/ParkingContext';
import { EVChargerCard } from '../components/ev/EVChargerCard';
import { Zap, BatteryCharging, ShieldCheck, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

export const EVCharging = () => {
  const { evStations } = useParking();
  const [stations, setStations] = useState(evStations);

  const handleToggleSession = (chargerId) => {
    setStations(prev => prev.map(s => {
      if (s.chargerId === chargerId) {
        const isCharging = s.status === 'Charging';
        const newStatus = isCharging ? 'Available' : 'Charging';
        toast.success(isCharging ? `Charging session stopped for ${s.chargerId}` : `Fast Charging session started on ${s.chargerId}`);
        return {
          ...s,
          status: newStatus,
          activeVehicleNumber: isCharging ? null : 'DL 01 EV 2026',
          energyDeliveredKwh: isCharging ? s.energyDeliveredKwh : 1.2
        };
      }
      return s;
    }));
  };

  const activeChargingCount = stations.filter(s => s.status === 'Charging').length;
  const totalPowerKw = stations.reduce((acc, s) => acc + (s.status === 'Charging' ? s.powerKw : 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            EV Rapid Charging Hub Management
          </h2>
          <p className="text-xs text-app-subtext">Monitor UltraFast DC (50kW) & AC Fast Chargers, power load, and sessions</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 bg-amber-500/10 text-amber-600 dark:text-amber-300 font-extrabold text-xs rounded-xl border border-amber-500/20 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span>{activeChargingCount} Active Sessions ({totalPowerKw} kW Power Load)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stations.map(station => (
          <EVChargerCard
            key={station.chargerId}
            station={station}
            onToggleSession={handleToggleSession}
          />
        ))}
      </div>
    </div>
  );
};
