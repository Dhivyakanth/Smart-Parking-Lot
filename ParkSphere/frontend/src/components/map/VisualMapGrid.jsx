import React, { useState } from 'react';
import { Car, Zap, Shield, AlertOctagon, CheckCircle } from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { SlotDetailModal } from './SlotDetailModal';
import { GlassCard } from '../common/GlassCard';

export const VisualMapGrid = ({ onOpenExitModal }) => {
  const { slots, activeVehicles } = useParking();

  const [selectedZone, setSelectedZone] = useState('All');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [slotModalOpen, setSlotModalOpen] = useState(false);

  const zones = ['All', 'Zone A (Ground Floor)', 'Zone B (VIP / SUV)', 'Zone C (Compact / Bikes)', 'EV Hub (Fast Charging)', 'Zone D (Heavy Vehicles)'];

  const filteredSlots = slots.filter(slot => {
    if (selectedZone !== 'All' && slot.zone !== selectedZone) return false;
    return true;
  });

  const getSlotColor = (status) => {
    switch (status) {
      case 'Available':
        return 'border-[#6E8E99] bg-[#6E8E99]/10 text-[#6E8E99] dark:bg-[#6E8E99]/20';
      case 'Occupied':
        return 'border-[#B48767] bg-[#B48767]/15 text-[#B48767] dark:bg-[#B48767]/25';
      case 'Reserved':
        return 'border-[#C2A392] bg-[#C2A392]/20 text-[#C2A392] dark:bg-[#C2A392]/30';
      case 'Maintenance':
        return 'border-[#D4CCC1] bg-[#D4CCC1]/30 text-gray-600 dark:bg-gray-700/40';
      default:
        return 'border-gray-300 bg-gray-100';
    }
  };

  const handleSlotClick = (slot) => {
    setSelectedSlot(slot);
    setSlotModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Zone Selector Filter Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-app-darkCard p-4 rounded-2xl border border-app-border dark:border-app-darkBorder shadow-saas">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-app-subtext uppercase tracking-wider">Filter Zone:</span>
          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-bold text-app-text dark:text-white focus:outline-none focus:ring-2 focus:ring-ocean/40"
          >
            {zones.map(z => <option key={z} value={z}>{z}</option>)}
          </select>
        </div>

        {/* Legend */}
        <div className="flex items-center flex-wrap gap-4 text-xs font-bold">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#6E8E99]" />
            <span className="text-app-text dark:text-gray-300">Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#B48767]" />
            <span className="text-app-text dark:text-gray-300">Occupied</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#C2A392]" />
            <span className="text-app-text dark:text-gray-300">Reserved</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#D4CCC1]" />
            <span className="text-app-text dark:text-gray-300">Maintenance</span>
          </div>
        </div>
      </div>

      {/* Grid Display */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {filteredSlots.map((slot) => {
          const vehicle = activeVehicles.find(v => v.slotNumber === slot.slotNumber);
          const colorClass = getSlotColor(slot.status);

          return (
            <div
              key={slot.id}
              onClick={() => handleSlotClick(slot)}
              className={`
                relative p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer
                hover:-translate-y-1 hover:shadow-saas-lg flex flex-col justify-between h-36
                ${colorClass}
              `}
            >
              <div className="flex items-center justify-between">
                <span className="text-base font-black tracking-tight">{slot.slotNumber}</span>
                {slot.type === 'EV' ? (
                  <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-black/10 dark:bg-white/10 rounded">
                    {slot.type}
                  </span>
                )}
              </div>

              {/* Slot Center Indicator */}
              <div className="my-auto text-center">
                {slot.status === 'Occupied' ? (
                  <div>
                    <Car className="w-8 h-8 mx-auto mb-1 animate-bounce" />
                    <p className="text-[11px] font-extrabold truncate text-app-text dark:text-white">
                      {vehicle?.vehicleNumber || 'Parked'}
                    </p>
                  </div>
                ) : slot.status === 'Available' ? (
                  <p className="text-xs font-bold tracking-wide">Available</p>
                ) : slot.status === 'Reserved' ? (
                  <p className="text-xs font-bold tracking-wide">Reserved</p>
                ) : (
                  <p className="text-xs font-bold tracking-wide">Under Maintenance</p>
                )}
              </div>

              <div className="flex items-center justify-between text-[10px] opacity-80 pt-1 border-t border-current/20">
                <span>{slot.zone.split(' ')[0]} {slot.zone.split(' ')[1]}</span>
                <span>₹{slot.hourlyRate}/h</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slot Detail Modal */}
      <SlotDetailModal
        slot={selectedSlot}
        isOpen={slotModalOpen}
        onClose={() => setSlotModalOpen(false)}
        onOpenExitModal={onOpenExitModal}
      />
    </div>
  );
};
