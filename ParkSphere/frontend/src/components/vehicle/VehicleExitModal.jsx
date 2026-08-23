import React, { useState } from 'react';
import { X, LogOut, CreditCard, QrCode, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { calculateFee } from '../../utils/feeCalculator';

export const VehicleExitModal = ({ isOpen, onClose, selectedVehicleId = null }) => {
  const { activeVehicles, processVehicleExit } = useParking();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState(selectedVehicleId);
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  if (!isOpen) return null;

  // Filter vehicles matching search term or selected ID
  const filteredVehicles = activeVehicles.filter(v => 
    v.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.slotNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.ownerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedVehicle = activeVehicles.find(v => v.id === selectedId || v.slotNumber === selectedId || v.vehicleNumber === selectedId) || (filteredVehicles.length > 0 ? filteredVehicles[0] : null);

  const feeDetails = selectedVehicle ? calculateFee({
    vehicleType: selectedVehicle.vehicleType,
    entryTime: selectedVehicle.entryTime,
    isEVCharging: selectedVehicle.vehicleType === 'EV' || selectedVehicle.slotNumber.startsWith('EV')
  }) : null;

  const handleCheckout = () => {
    if (!selectedVehicle) return;
    const history = processVehicleExit(selectedVehicle.id, paymentMethod);
    if (history) {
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
              <LogOut className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold tracking-tight">Vehicle Exit & Fee Settlement</h2>
              <p className="text-xs text-white/80">Automated Fee Calculation & Digital Invoice</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 overflow-y-auto custom-scrollbar flex-1">
          {/* Select Active Vehicle */}
          <div>
            <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-1">
              Search & Select Active Vehicle
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Type vehicle plate # or slot code..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-medium text-app-text dark:text-white"
            />
            {filteredVehicles.length > 1 && (
              <select
                value={selectedVehicle?.id || ''}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-full mt-2 px-3 py-2 rounded-xl bg-app-bg dark:bg-app-darkBg border border-app-border dark:border-app-darkBorder text-xs font-bold text-app-text dark:text-white"
              >
                {filteredVehicles.map(v => (
                  <option key={v.id} value={v.id}>
                    {v.vehicleNumber} (Slot {v.slotNumber}) - {v.ownerName}
                  </option>
                ))}
              </select>
            )}
          </div>

          {selectedVehicle && feeDetails ? (
            <div className="space-y-4">
              {/* Vehicle Ticket Preview */}
              <div className="p-4 bg-app-bg dark:bg-app-darkBg rounded-2xl border border-app-border dark:border-app-darkBorder space-y-2">
                <div className="flex justify-between items-center pb-2 border-b border-app-border dark:border-app-darkBorder">
                  <div>
                    <h3 className="font-extrabold text-base text-app-text dark:text-white">{selectedVehicle.vehicleNumber}</h3>
                    <p className="text-xs text-app-subtext">{selectedVehicle.ownerName} • {selectedVehicle.vehicleType}</p>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1 bg-ocean text-white rounded-lg text-xs font-black">
                      Slot {selectedVehicle.slotNumber}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div>
                    <span className="text-app-subtext">Entry Time: </span>
                    <span className="font-bold text-app-text dark:text-gray-200">
                      {new Date(selectedVehicle.entryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div>
                    <span className="text-app-subtext">Total Duration: </span>
                    <span className="font-bold text-ocean">{feeDetails.durationFormatted}</span>
                  </div>
                </div>
              </div>

              {/* Fee Breakdown Card */}
              <div className="p-4 bg-ocean-50/50 dark:bg-ocean-950/30 rounded-2xl border border-ocean/20 space-y-2">
                <h4 className="text-xs font-extrabold uppercase text-ocean tracking-wider">
                  Fee Calculation Summary
                </h4>
                
                <div className="flex justify-between text-xs text-app-text dark:text-gray-200">
                  <span>Base Rate ({selectedVehicle.vehicleType}):</span>
                  <span>₹{feeDetails.baseHourlyRate}/hr × {feeDetails.totalHours} hrs</span>
                </div>

                {feeDetails.discount > 0 && (
                  <div className="flex justify-between text-xs text-emerald-600 font-medium">
                    <span>EV Charging Discount:</span>
                    <span>-₹{feeDetails.discount}</span>
                  </div>
                )}

                {feeDetails.overstayPenalty > 0 && (
                  <div className="flex justify-between text-xs text-red-600 font-bold">
                    <span>Overstay Penalty Charge:</span>
                    <span>+₹{feeDetails.overstayPenalty}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-ocean/20 flex justify-between items-center">
                  <span className="text-sm font-extrabold text-app-text dark:text-white">Total Payable Amount:</span>
                  <span className="text-2xl font-black text-terracotta">₹{feeDetails.totalFee}</span>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-bold text-app-text dark:text-gray-200 mb-2">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['UPI', 'Card', 'Cash', 'Wallet'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`
                        py-2.5 px-3 rounded-xl text-xs font-bold border transition-all text-center
                        ${paymentMethod === m
                          ? 'bg-ocean text-white border-ocean shadow-sm'
                          : 'bg-app-bg dark:bg-app-darkBg text-app-subtext border-app-border dark:border-app-darkBorder hover:bg-gray-100 dark:hover:bg-gray-800'}
                      `}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Checkout Action Button */}
              <div className="pt-2">
                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-terracotta hover:bg-ocean text-white font-extrabold text-xs rounded-xl shadow-saas flex items-center justify-center gap-2 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Checkout & Generate PDF Receipt</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-app-subtext">
              <AlertTriangle className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="text-xs font-semibold">No matching active vehicle found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
