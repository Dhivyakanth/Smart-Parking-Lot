import React, { useState } from 'react';
import { GlassCard } from '../components/common/GlassCard';
import { useParking } from '../context/ParkingContext';
import { LiveDurationBadge } from '../components/vehicle/LiveDurationBadge';
import { Car, Clock, Search, LogOut, AlertTriangle, ShieldCheck } from 'lucide-react';

export const ActiveVehicles = ({ onOpenExitModal }) => {
  const { activeVehicles } = useParking();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');

  const filteredVehicles = activeVehicles.filter(v => {
    const matchesSearch = 
      v.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.slotNumber.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = selectedType === 'All' || v.vehicleType === selectedType;

    return matchesSearch && matchesType;
  });

  const overstayCount = activeVehicles.filter(v => v.isOverstayed).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            Active Parked Vehicles ({activeVehicles.length})
          </h2>
          <p className="text-xs text-app-subtext">Real-time live parking duration timers & exit processing</p>
        </div>

        {overstayCount > 0 && (
          <div className="px-4 py-2 bg-red-500 text-white font-extrabold text-xs rounded-2xl flex items-center gap-2 animate-bounce shadow-saas">
            <AlertTriangle className="w-4 h-4" />
            <span>{overstayCount} Vehicle(s) Overstay Warning (&gt;4h)</span>
          </div>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-app-darkCard p-4 rounded-2xl border border-app-border dark:border-app-darkBorder shadow-saas">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search active vehicle #, owner, or slot code..."
            className="w-full pl-10 pr-4 py-2 bg-app-bg dark:bg-app-darkBg text-app-text dark:text-white rounded-xl border border-app-border dark:border-app-darkBorder text-xs font-medium focus:ring-2 focus:ring-ocean/40"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-app-subtext">Type:</span>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3.5 py-2 bg-app-bg dark:bg-app-darkBg text-app-text dark:text-white rounded-xl border border-app-border dark:border-app-darkBorder text-xs font-bold"
          >
            <option value="All">All Types</option>
            <option value="Car">Car</option>
            <option value="SUV">SUV</option>
            <option value="Bike">Bike</option>
            <option value="EV">EV</option>
            <option value="Van">Van</option>
            <option value="Bus">Bus</option>
            <option value="Truck">Truck</option>
          </select>
        </div>
      </div>

      {/* Vehicle Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVehicles.map((v) => (
          <GlassCard key={v.id} className="space-y-4 relative overflow-hidden">
            {v.isOverstayed && (
              <div className="bg-red-500 text-white text-[10px] font-black uppercase px-3 py-1 text-center -mx-6 -mt-6 mb-3">
                🚨 Overstay Limit Exceeded
              </div>
            )}

            <div className="flex items-start justify-between">
              <div>
                <span className="px-2.5 py-1 bg-ocean/15 text-ocean text-xs font-extrabold rounded-lg">
                  Slot {v.slotNumber}
                </span>
                <h3 className="text-lg font-black text-app-text dark:text-white mt-2">
                  {v.vehicleNumber}
                </h3>
                <p className="text-xs font-medium text-app-subtext">{v.ownerName} • {v.mobileNumber}</p>
              </div>

              <div className="p-2.5 bg-gray-100 dark:bg-gray-800 text-ocean rounded-2xl">
                <Car className="w-6 h-6" />
              </div>
            </div>

            <div className="p-3 bg-app-bg dark:bg-app-darkBg rounded-2xl border border-app-border dark:border-app-darkBorder space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-app-subtext">Vehicle Type & Model:</span>
                <span className="font-bold text-app-text dark:text-gray-200">{v.vehicleBrand || v.vehicleType}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-app-subtext">Entry Gate:</span>
                <span className="font-bold text-app-text dark:text-gray-200">{v.entryGate}</span>
              </div>
              <div className="flex justify-between items-center pt-1 border-t border-app-border dark:border-app-darkBorder">
                <span className="text-app-subtext">Duration & Fee:</span>
                <LiveDurationBadge entryTime={v.entryTime} vehicleType={v.vehicleType} />
              </div>
            </div>

            <button
              onClick={() => onOpenExitModal(v.id)}
              className="w-full py-2.5 bg-terracotta hover:bg-ocean text-white font-bold rounded-xl text-xs shadow-sm flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Process Checkout & Exit</span>
            </button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};
