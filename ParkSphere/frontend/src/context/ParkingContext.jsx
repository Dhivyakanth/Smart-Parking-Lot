import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { initializeDataStore, setStoredData } from '../services/mockEngine';
import { allocateSmartSlot } from '../utils/slotAllocator';
import { calculateFee } from '../utils/feeCalculator';
import { generateReceiptPDF } from '../services/pdfGenerator';

const ParkingContext = createContext();

export const ParkingProvider = ({ children }) => {
  const [data, setData] = useState(() => initializeDataStore());

  const { slots, vehicles: activeVehicles, history, reservations, evStations, notifications } = data;

  // Persist state updates to local storage
  const updateDataState = (newPartial) => {
    setData(prev => {
      const next = { ...prev, ...newPartial };
      if (newPartial.slots) setStoredData('parksphere_slots_v1', next.slots);
      if (newPartial.vehicles) setStoredData('parksphere_vehicles_v1', next.vehicles);
      if (newPartial.history) setStoredData('parksphere_history_v1', next.history);
      if (newPartial.reservations) setStoredData('parksphere_reservations_v1', next.reservations);
      if (newPartial.evStations) setStoredData('parksphere_ev_v1', next.evStations);
      if (newPartial.notifications) setStoredData('parksphere_notifications_v1', next.notifications);
      return next;
    });
  };

  // Overstay Alert Engine - Check active vehicles every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      let updatedVehicles = [...activeVehicles];
      let newAlerts = [];

      updatedVehicles.forEach((v, index) => {
        const entryMs = new Date(v.entryTime).getTime();
        const durationHours = (now - entryMs) / (1000 * 60 * 60);

        if (durationHours > 4 && !v.isOverstayed) {
          updatedVehicles[index] = { ...v, isOverstayed: true, status: 'Overstayed' };
          newAlerts.push({
            id: 'notif_' + Date.now() + index,
            title: '🚨 Overstay Alert Warning',
            message: `Vehicle ${v.vehicleNumber} at Slot ${v.slotNumber} has exceeded the 4-hour parking limit.`,
            type: 'OVERSTAY',
            read: false,
            timestamp: new Date().toISOString(),
            vehicleNumber: v.vehicleNumber,
            slotNumber: v.slotNumber
          });
        }
      });

      if (newAlerts.length > 0) {
        updateDataState({
          vehicles: updatedVehicles,
          notifications: [...newAlerts, ...notifications]
        });
        toast.error(`ALERT: ${newAlerts.length} vehicle(s) exceeded 4h limit!`, { duration: 5000 });
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [activeVehicles, notifications]);

  // Action 1: Register Vehicle Entry & Auto Allocate Slot
  const registerVehicleEntry = (formData) => {
    const { vehicleNumber, ownerName, mobileNumber, vehicleType, vehicleColor, vehicleBrand, purposeOfVisit, entryGate } = formData;

    // Check duplicate active vehicle
    const existing = activeVehicles.find(v => v.vehicleNumber.toLowerCase() === vehicleNumber.trim().toLowerCase() && v.status === 'Active');
    if (existing) {
      toast.error(`Vehicle ${vehicleNumber} is already currently parked in Slot ${existing.slotNumber}!`);
      return null;
    }

    // Allocate Slot
    const allocation = allocateSmartSlot(slots, vehicleType);
    if (!allocation.slot) {
      toast.error(allocation.message);
      return null;
    }

    const assignedSlot = allocation.slot;
    const now = new Date();
    const qrCode = `PKSP-${vehicleNumber.replace(/\s+/g, '').toUpperCase()}-${assignedSlot.slotNumber}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newVehicle = {
      id: 'veh_' + Date.now(),
      vehicleNumber: vehicleNumber.toUpperCase(),
      ownerName,
      mobileNumber,
      vehicleType,
      vehicleColor: vehicleColor || 'Default',
      vehicleBrand: vehicleBrand || 'Generic',
      purposeOfVisit: purposeOfVisit || 'Visitor',
      entryGate: entryGate || 'Gate 1',
      slotNumber: assignedSlot.slotNumber,
      entryTime: now.toISOString(),
      qrTicketCode: qrCode,
      status: 'Active',
      isOverstayed: false
    };

    // Update Slot status to Occupied
    const updatedSlots = slots.map(s => 
      s.id === assignedSlot.id ? { ...s, status: 'Occupied', currentVehicleId: newVehicle.id } : s
    );

    const newNotification = {
      id: 'notif_' + Date.now(),
      title: '🚘 Vehicle Entry Registered',
      message: `${newVehicle.vehicleNumber} (${newVehicle.vehicleType}) parked in Slot ${newVehicle.slotNumber}`,
      type: 'INFO',
      read: false,
      timestamp: now.toISOString(),
      vehicleNumber: newVehicle.vehicleNumber,
      slotNumber: newVehicle.slotNumber
    };

    updateDataState({
      slots: updatedSlots,
      vehicles: [newVehicle, ...activeVehicles],
      notifications: [newNotification, ...notifications]
    });

    toast.success(`Allocated Slot ${assignedSlot.slotNumber} for ${newVehicle.vehicleNumber}`);
    return newVehicle;
  };

  // Action 2: Process Vehicle Exit & Fee Calculation
  const processVehicleExit = (vehicleId, paymentMethod = 'UPI') => {
    const vehicle = activeVehicles.find(v => v.id === vehicleId || v.vehicleNumber === vehicleId || v.slotNumber === vehicleId);
    if (!vehicle) {
      toast.error('Vehicle record not found!');
      return null;
    }

    const exitTime = new Date();
    const isEV = vehicle.vehicleType === 'EV' || vehicle.slotNumber.startsWith('EV');
    
    // Fee computation
    const feeDetails = calculateFee({
      vehicleType: vehicle.vehicleType,
      entryTime: vehicle.entryTime,
      exitTime,
      isEVCharging: isEV
    });

    const receiptId = `RCP-${exitTime.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const historyRecord = {
      id: 'hist_' + Date.now(),
      vehicleNumber: vehicle.vehicleNumber,
      ownerName: vehicle.ownerName,
      mobileNumber: vehicle.mobileNumber,
      vehicleType: vehicle.vehicleType,
      slotNumber: vehicle.slotNumber,
      entryTime: vehicle.entryTime,
      exitTime: exitTime.toISOString(),
      durationMinutes: feeDetails.totalMinutes,
      durationFormatted: feeDetails.durationFormatted,
      baseFee: feeDetails.rawFee,
      overstayPenalty: feeDetails.overstayPenalty,
      discount: feeDetails.discount,
      totalFee: feeDetails.totalFee,
      paymentMethod,
      receiptId,
      processedBy: 'Operator Gate Console'
    };

    // Free the parking slot
    const updatedSlots = slots.map(s => 
      s.slotNumber === vehicle.slotNumber ? { ...s, status: 'Available', currentVehicleId: null } : s
    );

    // Remove from active vehicles
    const updatedVehicles = activeVehicles.filter(v => v.id !== vehicle.id);

    const newNotification = {
      id: 'notif_' + Date.now(),
      title: '✅ Vehicle Exited Successfully',
      message: `${vehicle.vehicleNumber} cleared Slot ${vehicle.slotNumber}. Fee collected: ₹${feeDetails.totalFee}`,
      type: 'SUCCESS',
      read: false,
      timestamp: exitTime.toISOString(),
      vehicleNumber: vehicle.vehicleNumber,
      slotNumber: vehicle.slotNumber
    };

    updateDataState({
      slots: updatedSlots,
      vehicles: updatedVehicles,
      history: [historyRecord, ...history],
      notifications: [newNotification, ...notifications]
    });

    toast.success(`Exit completed! Fee collected: ₹${feeDetails.totalFee}`);
    
    // Auto generate PDF receipt download
    generateReceiptPDF(historyRecord);

    return historyRecord;
  };

  // Action 3: Reserve Parking Slot
  const reserveSlot = (reservationData) => {
    const { ownerName, mobileNumber, vehicleNumber, vehicleType, slotNumber, notes } = reservationData;

    const targetSlot = slots.find(s => s.slotNumber === slotNumber);
    if (!targetSlot) {
      toast.error('Selected slot does not exist!');
      return false;
    }

    if (targetSlot.status !== 'Available') {
      toast.error(`Slot ${slotNumber} is currently ${targetSlot.status} and cannot be reserved.`);
      return false;
    }

    const now = new Date();
    const expiry = new Date(now.getTime() + 30 * 60 * 1000); // 30 mins

    const newReservation = {
      id: 'res_' + Date.now(),
      reservationId: `RES-${Math.floor(10000 + Math.random() * 90000)}`,
      ownerName,
      mobileNumber,
      vehicleNumber: vehicleNumber.toUpperCase(),
      vehicleType,
      slotNumber,
      startTime: now.toISOString(),
      expiryTime: expiry.toISOString(),
      status: 'Active',
      notes: notes || 'Pre-booked slot',
      reservationFee: 50
    };

    const updatedSlots = slots.map(s => 
      s.slotNumber === slotNumber ? { ...s, status: 'Reserved' } : s
    );

    updateDataState({
      slots: updatedSlots,
      reservations: [newReservation, ...reservations]
    });

    toast.success(`Slot ${slotNumber} reserved for ${vehicleNumber}! Holds for 30 minutes.`);
    return true;
  };

  // Action 4: Update Slot Status (Admin Override)
  const updateSlotStatus = (slotNumber, newStatus) => {
    const updatedSlots = slots.map(s => 
      s.slotNumber === slotNumber ? { ...s, status: newStatus } : s
    );
    updateDataState({ slots: updatedSlots });
    toast.success(`Slot ${slotNumber} status updated to ${newStatus}`);
  };

  // Action 5: Notification Actions
  const markNotificationRead = (notifId) => {
    const updated = notifications.map(n => n.id === notifId ? { ...n, read: true } : n);
    updateDataState({ notifications: updated });
  };

  const clearAllNotifications = () => {
    updateDataState({ notifications: [] });
    toast.success('All notifications cleared');
  };

  return (
    <ParkingContext.Provider value={{
      slots,
      activeVehicles,
      history,
      reservations,
      evStations,
      notifications,
      registerVehicleEntry,
      processVehicleExit,
      reserveSlot,
      updateSlotStatus,
      markNotificationRead,
      clearAllNotifications
    }}>
      {children}
    </ParkingContext.Provider>
  );
};

export const useParking = () => useContext(ParkingContext);
