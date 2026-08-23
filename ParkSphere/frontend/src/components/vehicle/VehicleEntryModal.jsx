import React, { useState } from 'react';
import { X, Car, Plus, ShieldCheck, Zap } from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { VEHICLE_RATES } from '../../utils/feeCalculator';

export const VehicleEntryModal = ({ isOpen, onClose, onVehicleCreated }) => {
  const { registerVehicleEntry } = useParking();

  const [formData, setFormData] = useState({
    vehicleNumber: '',
    ownerName: '',
    mobileNumber: '',
    vehicleType: 'Car',
    vehicleColor: '',
    vehicleBrand: '',
    purposeOfVisit: 'General Visitor',
    entryGate: 'Gate 1 (Main Entrance)'
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.vehicleNumber || !formData.ownerName || !formData.mobileNumber) {
      return;
    }

    const created = registerVehicleEntry(formData);
    if (created) {
      onVehicleCreated(created);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white dark:bg-app-darkCard rounded-3xl shadow-2xl border border-app-border dark:border-app-darkBorder overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-sidebar-gradient p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 rounded-2xl backdrop-blur-md">
              <Car className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold tracking-tight">New Vehicle Entry Registration</h2>
              <p className="text-xs text-white/80">Automated Smart Slot Allocation & Ticket Gen</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto custom-scrollbar flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Vehicle Plate Number *
              </label>
              <input
                type="text"
                name="vehicleNumber"
                required
                value={formData.vehicleNumber}
                onChange={handleChange}
                placeholder="e.g. MH 12 AB 1234"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-bold uppercase focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Owner / Driver Name *
              </label>
              <input
                type="text"
                name="ownerName"
                required
                value={formData.ownerName}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Vehicle Type *
              </label>
              <select
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-bold focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              >
                {Object.entries(VEHICLE_RATES).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.name} (₹{item.rate}/hr)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Vehicle Brand & Model
              </label>
              <input
                type="text"
                name="vehicleBrand"
                value={formData.vehicleBrand}
                onChange={handleChange}
                placeholder="e.g. Hyundai Creta"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Vehicle Color
              </label>
              <input
                type="text"
                name="vehicleColor"
                value={formData.vehicleColor}
                onChange={handleChange}
                placeholder="e.g. Pearl White"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Purpose of Visit
              </label>
              <select
                name="purposeOfVisit"
                value={formData.purposeOfVisit}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              >
                <option value="General Visitor">General Visitor</option>
                <option value="VIP Guest">VIP Guest</option>
                <option value="Business Executive">Business Executive</option>
                <option value="Staff Member">Staff Member</option>
                <option value="Delivery / Vendor">Delivery / Vendor</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
                Entry Gate
              </label>
              <select
                name="entryGate"
                value={formData.entryGate}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              >
                <option value="Gate 1 (Main Entrance)">Gate 1 (Main Entrance)</option>
                <option value="Gate 2 (East Entrance)">Gate 2 (East Entrance)</option>
                <option value="Gate 3 (South Gate)">Gate 3 (South Gate)</option>
                <option value="Gate 4 (VIP Gate)">Gate 4 (VIP Gate)</option>
              </select>
            </div>
          </div>

          {/* Allocation Info Box */}
          <div className="p-3.5 bg-ocean-50/50 dark:bg-ocean-950/20 border border-ocean/20 rounded-2xl flex items-center gap-3">
            <Zap className="w-5 h-5 text-ocean flex-shrink-0" />
            <p className="text-xs text-ocean-700 dark:text-mist-light">
              <span className="font-bold">AI Allocation Active:</span> Nearest available slot matching vehicle type will be assigned automatically upon submission.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-app-subtext hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-ocean hover:bg-terracotta text-white rounded-xl text-xs font-bold shadow-saas flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Allocate Slot & Generate QR</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
