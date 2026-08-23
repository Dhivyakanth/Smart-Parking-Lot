import React, { useState } from 'react';
import { GlassCard } from '../components/common/GlassCard';
import { useParking } from '../context/ParkingContext';
import { QRTicketModal } from '../components/vehicle/QRTicketModal';
import { VEHICLE_RATES } from '../utils/feeCalculator';
import { Car, Plus, ShieldCheck, Zap, ArrowRight } from 'lucide-react';

export const VehicleEntry = () => {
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

  const [createdVehicle, setCreatedVehicle] = useState(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const created = registerVehicleEntry(formData);
    if (created) {
      setCreatedVehicle(created);
      setQrModalOpen(true);
      // Reset form
      setFormData({
        vehicleNumber: '',
        ownerName: '',
        mobileNumber: '',
        vehicleType: 'Car',
        vehicleColor: '',
        vehicleBrand: '',
        purposeOfVisit: 'General Visitor',
        entryGate: 'Gate 1 (Main Entrance)'
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            Vehicle Entry & Smart Registration
          </h2>
          <p className="text-xs text-app-subtext">Register inbound vehicles for instant slot allocation and QR ticket generation</p>
        </div>
      </div>

      <GlassCard className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1.5">
                Vehicle Plate Registration Number *
              </label>
              <input
                type="text"
                name="vehicleNumber"
                required
                value={formData.vehicleNumber}
                onChange={handleChange}
                placeholder="e.g. MH 12 AB 1234"
                className="w-full px-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-sm font-extrabold uppercase tracking-wide focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1.5">
                Owner / Driver Name *
              </label>
              <input
                type="text"
                name="ownerName"
                required
                value={formData.ownerName}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-sm font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1.5">
                Mobile Contact Number *
              </label>
              <input
                type="tel"
                name="mobileNumber"
                required
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-sm font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1.5">
                Vehicle Type (Pricing Tier) *
              </label>
              <select
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-sm font-extrabold focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              >
                {Object.entries(VEHICLE_RATES).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.name} — ₹{item.rate}/hour
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1.5">
                Vehicle Brand & Model
              </label>
              <input
                type="text"
                name="vehicleBrand"
                value={formData.vehicleBrand}
                onChange={handleChange}
                placeholder="e.g. Tata Harrier / Honda City"
                className="w-full px-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-sm font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1.5">
                Vehicle Color
              </label>
              <input
                type="text"
                name="vehicleColor"
                value={formData.vehicleColor}
                onChange={handleChange}
                placeholder="e.g. Matte Black"
                className="w-full px-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-sm font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1.5">
                Purpose of Visit
              </label>
              <select
                name="purposeOfVisit"
                value={formData.purposeOfVisit}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-sm font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              >
                <option value="General Visitor">General Visitor</option>
                <option value="VIP Guest">VIP Guest</option>
                <option value="Business Executive">Business Executive</option>
                <option value="Staff Member">Staff Member</option>
                <option value="Delivery / Vendor">Delivery / Vendor</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1.5">
                Entry Gate Console
              </label>
              <select
                name="entryGate"
                value={formData.entryGate}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-sm font-medium focus:ring-2 focus:ring-ocean/40 text-app-text dark:text-white"
              >
                <option value="Gate 1 (Main Entrance)">Gate 1 (Main Entrance)</option>
                <option value="Gate 2 (East Entrance)">Gate 2 (East Entrance)</option>
                <option value="Gate 3 (South Gate)">Gate 3 (South Gate)</option>
                <option value="Gate 4 (VIP Gate)">Gate 4 (VIP Gate)</option>
              </select>
            </div>
          </div>

          <div className="p-4 bg-ocean-50/50 dark:bg-ocean-950/20 border border-ocean/20 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-ocean" />
              <p className="text-xs text-ocean-700 dark:text-mist-light font-medium">
                <span className="font-bold">Smart Allocation Active:</span> System will automatically find and lock the nearest compatible slot matching {formData.vehicleType}.
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-ocean hover:bg-terracotta text-white font-extrabold text-sm rounded-2xl shadow-saas-lg flex items-center justify-center gap-2 transition-all duration-300"
          >
            <Plus className="w-5 h-5" />
            <span>Process Registration & Generate QR Ticket</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </GlassCard>

      {/* QR Ticket Modal */}
      <QRTicketModal
        vehicle={createdVehicle}
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
      />
    </div>
  );
};
