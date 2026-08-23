import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { X, Download, Printer, CheckCircle2, ShieldCheck, Car } from 'lucide-react';
import { generateReceiptPDF } from '../../services/pdfGenerator';

export const QRTicketModal = ({ vehicle, isOpen, onClose }) => {
  if (!isOpen || !vehicle) return null;

  const handleDownloadPDF = () => {
    generateReceiptPDF({
      receiptId: vehicle.qrTicketCode,
      vehicleNumber: vehicle.vehicleNumber,
      ownerName: vehicle.ownerName,
      vehicleType: vehicle.vehicleType,
      slotNumber: vehicle.slotNumber,
      entryTime: vehicle.entryTime,
      totalFee: 0,
      baseFee: 0,
      paymentMethod: 'Pass / QR Entry'
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white dark:bg-app-darkCard rounded-3xl shadow-2xl border border-app-border dark:border-app-darkBorder overflow-hidden">
        
        {/* Header */}
        <div className="bg-sidebar-gradient p-6 text-white text-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          <div className="inline-flex p-3 bg-white/20 backdrop-blur-md rounded-2xl mb-2">
            <Car className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight">ParkSphere AI QR Pass</h2>
          <p className="text-xs text-white/80 mt-1">Smart Gate Entry Ticket</p>
        </div>

        {/* Content */}
        <div className="p-6 text-center space-y-5">
          {/* QR Container */}
          <div className="inline-block p-4 bg-white rounded-2xl shadow-saas border border-app-border">
            <QRCodeCanvas 
              value={vehicle.qrTicketCode} 
              size={160} 
              fgColor="#2F2F2F"
              bgColor="#FFFFFF"
              level="H"
            />
          </div>

          <div className="bg-app-bg dark:bg-app-darkBg p-4 rounded-2xl border border-app-border dark:border-app-darkBorder text-left space-y-2">
            <div className="flex justify-between items-center pb-2 border-b border-app-border dark:border-app-darkBorder">
              <span className="text-xs font-semibold text-app-subtext dark:text-gray-400">Vehicle Number</span>
              <span className="text-sm font-extrabold text-app-text dark:text-white">{vehicle.vehicleNumber}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-app-subtext dark:text-gray-400">Allocated Slot</span>
              <span className="text-base font-black text-ocean">{vehicle.slotNumber}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-app-subtext dark:text-gray-400">Owner Name</span>
              <span className="text-xs font-bold text-app-text dark:text-gray-200">{vehicle.ownerName}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-app-subtext dark:text-gray-400">Entry Gate & Time</span>
              <span className="text-xs font-bold text-app-text dark:text-gray-200">
                {vehicle.entryGate} ({new Date(vehicle.entryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})
              </span>
            </div>
          </div>

          {/* Ticket Security Badge */}
          <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-600 font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Encrypted AI Anti-Duplicate Verification</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleDownloadPDF}
              className="flex-1 py-3 px-4 bg-ocean hover:bg-terracotta text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Ticket PDF</span>
            </button>

            <button
              onClick={handlePrint}
              className="py-3 px-4 bg-mist-dark dark:bg-gray-700 text-app-text dark:text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 hover:bg-sand transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
