import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import api, { normalize, normalizeList, getApiError } from '../services/api';
import { generateReceiptPDF } from '../services/pdfGenerator';

const ParkingContext = createContext();

const EMPTY_DATA = {
  slots: [],
  vehicles: [],
  history: [],
  reservations: [],
  evStations: [],
  notifications: []
};

export const ParkingProvider = ({ children }) => {
  const [data, setData] = useState(EMPTY_DATA);
  const [loading, setLoading] = useState(true);
  const serverOnline = useRef(true);

  const { slots, vehicles: activeVehicles, history, reservations, evStations, notifications } = data;

  // Fetch the complete dataset from the backend
  const fetchAll = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const [slotsRes, vehiclesRes, historyRes, reservationsRes, evRes, notifRes] = await Promise.all([
        api.get('/slots'),
        api.get('/vehicles'),
        api.get('/history'),
        api.get('/reservations'),
        api.get('/ev'),
        api.get('/notifications')
      ]);

      setData({
        slots: normalizeList(slotsRes.data),
        vehicles: normalizeList(vehiclesRes.data),
        history: normalizeList(historyRes.data),
        reservations: normalizeList(reservationsRes.data),
        evStations: normalizeList(evRes.data),
        notifications: normalizeList(notifRes.data)
      });

      if (!serverOnline.current) {
        serverOnline.current = true;
        toast.success('Backend reconnected');
      }
    } catch (error) {
      if (!silent || serverOnline.current) {
        serverOnline.current = false;
        toast.error(getApiError(error, 'Failed to load data'), { duration: 6000 });
      }
    } finally {
      if (!silent) setLoading(false);
    }
  };

  // Initial load + live polling so backend cron events (overstay/expiry) appear automatically
  useEffect(() => {
    fetchAll();
    const interval = setInterval(() => fetchAll(true), 30000);
    return () => clearInterval(interval);
  }, []);

  // Action 1: Register Vehicle Entry & Auto Allocate Slot
  const registerVehicleEntry = async (formData) => {
    try {
      const { data: res } = await api.post('/slots/entry', formData);
      const vehicle = normalize(res.vehicle);

      setData(prev => ({
        ...prev,
        vehicles: [vehicle, ...prev.vehicles],
        slots: prev.slots.map(s =>
          s.slotNumber === vehicle.slotNumber ? { ...s, status: 'Occupied', currentVehicleId: vehicle.id } : s
        )
      }));
      fetchAll(true); // sync notifications & canonical slot state

      toast.success(`Allocated Slot ${vehicle.slotNumber} for ${vehicle.vehicleNumber}`);
      return vehicle;
    } catch (error) {
      toast.error(getApiError(error, 'Vehicle entry failed'));
      return null;
    }
  };

  // Action 2: Process Vehicle Exit & Fee Calculation (fee computed on backend)
  const processVehicleExit = async (vehicleId, paymentMethod = 'UPI') => {
    const vehicle = activeVehicles.find(v => v.id === vehicleId || v.vehicleNumber === vehicleId || v.slotNumber === vehicleId);
    if (!vehicle) {
      toast.error('Vehicle record not found!');
      return null;
    }

    try {
      const { data: res } = await api.post('/slots/exit', { vehicleId: vehicle.id, paymentMethod });
      const record = normalize(res.history);

      setData(prev => ({
        ...prev,
        vehicles: prev.vehicles.filter(v => v.id !== vehicle.id),
        history: [record, ...prev.history],
        slots: prev.slots.map(s =>
          s.slotNumber === vehicle.slotNumber ? { ...s, status: 'Available', currentVehicleId: null } : s
        )
      }));
      fetchAll(true);

      toast.success(`Exit completed! Fee collected: ₹${record.totalFee}`);
      generateReceiptPDF(record);
      return record;
    } catch (error) {
      toast.error(getApiError(error, 'Exit processing failed'));
      return null;
    }
  };

  // Action 3: Reserve Parking Slot (30 min hold)
  const reserveSlot = async (reservationData) => {
    try {
      const { data: reservation } = await api.post('/reservations', reservationData);

      setData(prev => ({
        ...prev,
        reservations: [normalize(reservation), ...prev.reservations],
        slots: prev.slots.map(s =>
          s.slotNumber === reservation.slotNumber ? { ...s, status: 'Reserved' } : s
        )
      }));
      fetchAll(true);

      toast.success(`Slot ${reservation.slotNumber} reserved! Holds for 30 minutes.`);
      return true;
    } catch (error) {
      toast.error(getApiError(error, 'Reservation failed'));
      return false;
    }
  };

  // Action 4: Update Slot Status (Admin Override)
  const updateSlotStatus = async (slotNumber, newStatus) => {
    try {
      await api.post('/slots/status', { slotNumber, status: newStatus });
      setData(prev => ({
        ...prev,
        slots: prev.slots.map(s => (s.slotNumber === slotNumber ? { ...s, status: newStatus } : s))
      }));
      fetchAll(true);
      toast.success(`Slot ${slotNumber} status updated to ${newStatus}`);
    } catch (error) {
      toast.error(getApiError(error, 'Slot update failed'));
    }
  };

  // Action 5: Notification Actions
  const markNotificationRead = async (notifId) => {
    setData(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => (n.id === notifId ? { ...n, read: true } : n))
    }));
    try {
      await api.patch(`/notifications/${notifId}/read`);
    } catch {
      /* local state already updated; next poll will reconcile */
    }
  };

  const clearAllNotifications = async () => {
    setData(prev => ({ ...prev, notifications: [] }));
    try {
      await api.delete('/notifications');
      toast.success('All notifications cleared');
    } catch (error) {
      toast.error(getApiError(error, 'Could not clear notifications'));
    }
  };

  // Action 7: Delete a history record (admin only, enforced server-side too)
  const deleteHistoryRecord = async (recordId) => {
    try {
      await api.delete(`/history/${recordId}`);
      setData(prev => ({
        ...prev,
        history: prev.history.filter(h => h.id !== recordId)
      }));
      toast.success('History record deleted');
    } catch (error) {
      toast.error(getApiError(error, 'Delete failed'));
    }
  };

  // Action 8: Toggle EV Charging Session
  const toggleEvSession = async (chargerId, vehicleNumber) => {
    try {
      const { data: station } = await api.post('/ev/toggle', { chargerId, vehicleNumber });
      const normalized = normalize(station);
      setData(prev => ({
        ...prev,
        evStations: prev.evStations.map(s => (s.chargerId === chargerId ? normalized : s))
      }));
      toast.success(
        normalized.status === 'Charging'
          ? `Charging session started on ${chargerId}`
          : `Charging session stopped for ${chargerId}`
      );
    } catch (error) {
      toast.error(getApiError(error, 'EV toggle failed'));
    }
  };

  return (
    <ParkingContext.Provider value={{
      slots,
      activeVehicles,
      history,
      reservations,
      evStations,
      notifications,
      loading,
      registerVehicleEntry,
      processVehicleExit,
      reserveSlot,
      updateSlotStatus,
      markNotificationRead,
      clearAllNotifications,
      deleteHistoryRecord,
      toggleEvSession
    }}>
      {children}
    </ParkingContext.Provider>
  );
};

export const useParking = () => useContext(ParkingContext);
