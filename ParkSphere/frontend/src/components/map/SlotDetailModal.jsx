import React from 'react';
import { X, Car, Clock, Zap, ShieldCheck, Edit3 } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { useParking } from '../../context/ParkingContext';
import { LiveDurationBadge } from '../vehicle/LiveDurationBadge';

export const SlotDetailModal = ({ slot, isOpen, onClose, onOpenExitModal }) => {
  const { activeVehicles, updateSlotStatus } = useParking();

  if (!isOpen || !slot) return null;

  const vehicle = activeVehicles.find(v => v.slotNumber === slot.slotNumber);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white dark:bg-app-darkCard rounded-3xl shadow-2xl border border-app-border dark:border-app-darkBorder overflow-hidden">
        
        {/* Header */}
        <div className="bg-sidebar-gradient p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
              <Car className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">Slot Details: {slot.slotNumber}</h2>
              <p className="text-xs text-white/80">{slot.zone} • {slot.type} Slot</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between p-3 bg-app-bg dark:bg-app-darkBg rounded-2xl border border-app-border dark:border-app-darkBorder">
            <span className="text-xs font-bold text-app-subtext">Current Status</span>
            <StatusBadge status={slot.status} />
          </div>

          {/* If Vehicle Parked */}
          {slot.status === 'Occupied' && vehicle ? (
            <div className="p-4 bg-ocean-50/40 dark:bg-ocean-950/20 rounded-2xl border border-ocean/20 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base text-app-text dark:text-white">{vehicle.vehicleNumber}</h3>
                <LiveDurationBadge entryTime={vehicle.entryTime} vehicleType={vehicle.vehicleType} />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-app-subtext">Driver: </span>
                  <span className="font-bold text-app-text dark:text-gray-200">{vehicle.ownerName}</span>
                </div>
                <div>
                  <span className="text-app-subtext">Mobile: </span>
                  <span className="font-bold text-app-text dark:text-gray-200">{vehicle.mobileNumber}</span>
                </div>
                <div>
                  <span className="text-app-subtext">Vehicle Model: </span>
                  <span className="font-bold text-app-text dark:text-gray-200">{vehicle.vehicleBrand || vehicle.vehicleType}</span>
                </div>
                <div>
                  <span className="text-app-subtext">Gate Entered: </span>
                  <span className="font-bold text-app-text dark:text-gray-200">{vehicle.entryGate}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onOpenExitModal(vehicle.id);
                }}
                className="w-full mt-2 py-2.5 bg-terracotta hover:bg-ocean text-white font-bold rounded-xl text-xs shadow-sm transition-colors"
              >
                Checkout & Discharge Vehicle
              </button>
            </div>
          ) : (
            <div className="p-4 bg-gray-50 dark:bg-gray-800/40 rounded-2xl text-center text-xs text-app-subtext">
              <p className="font-bold">No active vehicle parked in this slot.</p>
              <p className="mt-1 text-[11px]">Hourly Rate: ₹{slot.hourlyRate}/hour</p>
            </div>
          )}

          {/* Quick Admin Override Buttons */}
          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-app-subtext mb-2">
              Admin Manual Override Status
            </label>
            <div className="grid grid-cols-4 gap-2">
              {['Available', 'Occupied', 'Reserved', 'Maintenance'].map((st) => (
                <button
                  key={st}
                  onClick={() => updateSlotStatus(slot.slotNumber, st)}
                  className={`
                    py-2 rounded-xl text-[10px] font-bold border transition-all text-center
                    ${slot.status === st 
                      ? 'bg-ocean text-white border-ocean shadow-sm' 
                      : 'bg-app-bg dark:bg-app-darkBg text-app-subtext border-app-border dark:border-app-darkBorder hover:bg-gray-100'}
                  `}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
