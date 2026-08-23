import React, { useState } from 'react';
import { GlassCard } from '../components/common/GlassCard';
import { useParking } from '../context/ParkingContext';
import { CalendarCheck, Clock, ShieldCheck, Plus, CheckCircle2 } from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';

export const Reservations = () => {
  const { slots, reservations, reserveSlot } = useParking();

  const [formData, setFormData] = useState({
    ownerName: '',
    mobileNumber: '',
    vehicleNumber: '',
    vehicleType: 'Car',
    slotNumber: '',
    notes: 'VIP Guest Arrival'
  });

  const availableSlots = slots.filter(s => s.status === 'Available');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.slotNumber) {
      alert('Please select an available parking slot!');
      return;
    }
    const success = reserveSlot(formData);
    if (success) {
      setFormData({
        ownerName: '',
        mobileNumber: '',
        vehicleNumber: '',
        vehicleType: 'Car',
        slotNumber: '',
        notes: ''
      });
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            Advance Slot Reservation System
          </h2>
          <p className="text-xs text-app-subtext">Pre-book parking slots with automated 30-minute hold auto-release timers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Form */}
        <GlassCard className="lg:col-span-1 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-clay/15 text-clay rounded-xl">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-app-text dark:text-white">New Reservation</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Owner / Guest Name *
              </label>
              <input
                type="text"
                name="ownerName"
                required
                value={formData.ownerName}
                onChange={handleChange}
                placeholder="Dr. Suresh Mehta"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border text-xs font-medium text-app-text dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                name="mobileNumber"
                required
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="+91 98210 55443"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border text-xs font-medium text-app-text dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Vehicle Plate # *
              </label>
              <input
                type="text"
                name="vehicleNumber"
                required
                value={formData.vehicleNumber}
                onChange={handleChange}
                placeholder="MH 14 GE 0001"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border text-xs font-extrabold uppercase text-app-text dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Select Available Slot *
              </label>
              <select
                name="slotNumber"
                required
                value={formData.slotNumber}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border text-xs font-bold text-app-text dark:text-white"
              >
                <option value="">-- Choose Slot --</option>
                {availableSlots.map(s => (
                  <option key={s.id} value={s.slotNumber}>
                    Slot {s.slotNumber} ({s.zone.split(' ')[0]}) — ₹{s.hourlyRate}/h
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Notes / Purpose
              </label>
              <input
                type="text"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="e.g. Executive Meeting"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border text-xs font-medium text-app-text dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-clay hover:bg-terracotta text-white font-bold rounded-xl text-xs shadow-sm flex items-center justify-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Confirm 30-Min Reservation Hold</span>
            </button>
          </form>
        </GlassCard>

        {/* Right Active Reservations */}
        <GlassCard className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-app-text dark:text-white">Active Reservations</h3>
            <span className="text-xs font-bold text-clay px-3 py-1 bg-clay/10 rounded-xl">
              Auto-Release Timer Active
            </span>
          </div>

          <div className="space-y-3">
            {reservations.map((res) => (
              <div
                key={res.id}
                className="p-4 rounded-2xl border border-app-border dark:border-app-darkBorder bg-app-bg dark:bg-app-darkBg flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-clay text-white text-xs font-black rounded-lg">
                      Slot {res.slotNumber}
                    </span>
                    <h4 className="font-black text-sm text-app-text dark:text-white">{res.vehicleNumber}</h4>
                    <span className="text-xs text-app-subtext">({res.reservationId})</span>
                  </div>
                  <p className="text-xs text-app-subtext mt-1">
                    Booked by <span className="font-bold text-app-text dark:text-gray-200">{res.ownerName}</span> ({res.mobileNumber})
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{res.notes}</p>
                </div>

                <div className="text-right">
                  <span className="px-3 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 font-extrabold text-xs rounded-xl flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Holds until {new Date(res.expiryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
