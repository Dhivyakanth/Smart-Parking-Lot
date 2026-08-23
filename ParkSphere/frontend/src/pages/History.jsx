import React, { useState } from 'react';
import { GlassCard } from '../components/common/GlassCard';
import { useParking } from '../context/ParkingContext';
import { useAuth } from '../context/AuthContext';
import { exportHistoryToCSV, generateReceiptPDF } from '../services/pdfGenerator';
import { Search, FileText, Trash2, ArrowDownToLine } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export const History = () => {
  const { history, deleteHistoryRecord } = useParking();
  const { isAdmin } = useAuth();
  const [searchParams] = useSearchParams();

  const initialSearch = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [dateFilter, setDateFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  const filteredHistory = history.filter(item => {
    const matchesSearch = 
      item.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.slotNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.receiptId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === 'All' || item.vehicleType === typeFilter;

    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            Complete Parking History Records ({filteredHistory.length})
          </h2>
          <p className="text-xs text-app-subtext">Archived vehicle exit logs, duration details, and billing receipts</p>
        </div>

        <button
          onClick={() => exportHistoryToCSV(filteredHistory)}
          className="px-4 py-2.5 bg-ocean hover:bg-terracotta text-white rounded-xl text-xs font-bold shadow-saas flex items-center gap-2 transition-all"
        >
          <ArrowDownToLine className="w-4 h-4" />
          <span>Export History to CSV</span>
        </button>
      </div>

      {/* Search & Filter Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-app-darkCard p-4 rounded-2xl border border-app-border dark:border-app-darkBorder shadow-saas">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search plate #, owner name, slot, or receipt code..."
            className="w-full pl-10 pr-4 py-2 bg-app-bg dark:bg-app-darkBg text-app-text dark:text-white rounded-xl border border-app-border dark:border-app-darkBorder text-xs font-medium focus:ring-2 focus:ring-ocean/40"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-app-subtext">Vehicle Type:</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 bg-app-bg dark:bg-app-darkBg text-app-text dark:text-white rounded-xl border border-app-border dark:border-app-darkBorder text-xs font-bold"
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
      </div>

      {/* History Data Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-app-border dark:border-app-darkBorder text-app-subtext uppercase font-extrabold">
              <tr>
                <th className="py-3.5 px-4">Receipt ID</th>
                <th className="py-3.5 px-4">Vehicle #</th>
                <th className="py-3.5 px-4">Owner Name</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Slot</th>
                <th className="py-3.5 px-4">Entry / Exit Time</th>
                <th className="py-3.5 px-4">Duration</th>
                <th className="py-3.5 px-4">Fee Paid</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-border dark:divide-app-darkBorder">
              {filteredHistory.length === 0 ? (
                <tr>
                  <td colSpan="9" className="py-8 text-center text-app-subtext font-semibold">
                    No parking history records found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredHistory.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-ocean">{item.receiptId}</td>
                    <td className="py-3.5 px-4 font-black text-app-text dark:text-white">{item.vehicleNumber}</td>
                    <td className="py-3.5 px-4 font-medium text-app-text dark:text-gray-200">{item.ownerName}</td>
                    <td className="py-3.5 px-4 font-bold text-app-subtext">{item.vehicleType}</td>
                    <td className="py-3.5 px-4 font-bold text-terracotta">{item.slotNumber}</td>
                    <td className="py-3.5 px-4 text-gray-500 text-[11px]">
                      <div>In: {new Date(item.entryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                      <div>Out: {new Date(item.exitTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-app-text dark:text-gray-200">{item.durationFormatted}</td>
                    <td className="py-3.5 px-4 font-black text-emerald-600">₹{item.totalFee} ({item.paymentMethod})</td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => generateReceiptPDF(item)}
                          className="p-2 text-ocean hover:text-terracotta hover:bg-ocean/10 rounded-xl transition-colors"
                          title="Download PDF Receipt"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                        {isAdmin && (
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete record ${item.receiptId} for ${item.vehicleNumber}? This cannot be undone.`)) {
                                deleteHistoryRecord(item.id);
                              }
                            }}
                            className="p-2 text-red-500/70 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors"
                            title="Delete Record (Admin)"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};
