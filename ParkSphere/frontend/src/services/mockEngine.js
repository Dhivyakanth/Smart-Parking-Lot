/**
 * ParkSphere AI - Core Data Engine & Local Storage Synchronization Service
 * Seed Data & State Management
 */

const STORAGE_KEYS = {
  SLOTS: 'parksphere_slots_v1',
  VEHICLES: 'parksphere_vehicles_v1',
  HISTORY: 'parksphere_history_v1',
  RESERVATIONS: 'parksphere_reservations_v1',
  EV_STATIONS: 'parksphere_ev_v1',
  NOTIFICATIONS: 'parksphere_notifications_v1',
  USER: 'parksphere_user_v1',
  THEME: 'parksphere_theme_v1'
};

// Initial Slots Generation (40 Slots)
const generateInitialSlots = () => {
  const slots = [];
  const zones = [
    { prefix: 'A', name: 'Zone A (Ground Floor)', count: 10, type: 'Standard', rate: 20 },
    { prefix: 'B', name: 'Zone B (VIP / SUV)', count: 10, type: 'VIP', rate: 30 },
    { prefix: 'C', name: 'Zone C (Compact / Bikes)', count: 10, type: 'Standard', rate: 10 },
    { prefix: 'EV', name: 'EV Hub (Fast Charging)', count: 6, type: 'EV', rate: 15 },
    { prefix: 'D', name: 'Zone D (Heavy Vehicles)', count: 4, type: 'Standard', rate: 60 }
  ];

  zones.forEach(z => {
    for (let i = 1; i <= z.count; i++) {
      const slotNumber = `${z.prefix}${i}`;
      let status = 'Available';
      // Seed initial mix of status
      if (['A1', 'A3', 'B2', 'C5', 'EV1'].includes(slotNumber)) status = 'Occupied';
      if (['A5', 'EV3'].includes(slotNumber)) status = 'Reserved';
      if (['B8'].includes(slotNumber)) status = 'Maintenance';

      slots.push({
        id: `slot_${slotNumber}`,
        slotNumber,
        zone: z.name,
        type: z.type,
        status,
        hourlyRate: z.rate,
        vehicleTypeAllowed: z.prefix === 'EV' ? ['EV'] : z.prefix === 'C' ? ['Bike', 'Car'] : z.prefix === 'D' ? ['Bus', 'Truck', 'Van'] : ['Car', 'SUV', 'EV'],
        isEVCharging: z.prefix === 'EV',
        currentVehicleId: null
      });
    }
  });

  return slots;
};

// Initial Active Vehicles
const generateInitialVehicles = (slots) => {
  const now = Date.now();
  return [
    {
      id: 'veh_101',
      vehicleNumber: 'MH 12 AB 1234',
      ownerName: 'Rahul Sharma',
      mobileNumber: '+91 98765 43210',
      vehicleType: 'Car',
      vehicleColor: 'Pearl White',
      vehicleBrand: 'Hyundai Creta',
      purposeOfVisit: 'Business Executive',
      entryGate: 'Gate 1 (Main Entrance)',
      slotNumber: 'A1',
      entryTime: new Date(now - 75 * 60 * 1000).toISOString(), // 75 mins ago
      qrTicketCode: 'PKSP-MH12AB1234-A1-8891',
      status: 'Active',
      isOverstayed: false
    },
    {
      id: 'veh_102',
      vehicleNumber: 'KA 05 MN 9988',
      ownerName: 'Ananya Verma',
      mobileNumber: '+91 98112 33445',
      vehicleType: 'SUV',
      vehicleColor: 'Matte Black',
      vehicleBrand: 'Tata Harrier',
      purposeOfVisit: 'VIP Guest',
      entryGate: 'Gate 2 (East Entrance)',
      slotNumber: 'B2',
      entryTime: new Date(now - 140 * 60 * 1000).toISOString(), // 140 mins ago
      qrTicketCode: 'PKSP-KA05MN9988-B2-4412',
      status: 'Active',
      isOverstayed: false
    },
    {
      id: 'veh_103',
      vehicleNumber: 'DL 01 EV 2026',
      ownerName: 'Vikramaditya Roy',
      mobileNumber: '+91 99988 77665',
      vehicleType: 'EV',
      vehicleColor: 'Emerald Blue',
      vehicleBrand: 'Nexon EV Max',
      purposeOfVisit: 'EV Charging & Shopping',
      entryGate: 'Gate 1 (Main Entrance)',
      slotNumber: 'EV1',
      entryTime: new Date(now - 45 * 60 * 1000).toISOString(),
      qrTicketCode: 'PKSP-DL01EV2026-EV1-9011',
      status: 'Active',
      isOverstayed: false
    },
    {
      id: 'veh_104',
      vehicleNumber: 'MH 04 BK 5521',
      ownerName: 'Siddharth Nair',
      mobileNumber: '+91 97654 32109',
      vehicleType: 'Bike',
      vehicleColor: 'Crimson Red',
      vehicleBrand: 'Royal Enfield 350',
      purposeOfVisit: 'Staff Visit',
      entryGate: 'Gate 3 (South Gate)',
      slotNumber: 'C5',
      entryTime: new Date(now - 280 * 60 * 1000).toISOString(), // Overstay warning! (>4h)
      qrTicketCode: 'PKSP-MH04BK5521-C5-3329',
      status: 'Active',
      isOverstayed: true
    }
  ];
};

// Initial History Records
const generateInitialHistory = () => {
  const now = Date.now();
  return [
    {
      id: 'hist_1',
      vehicleNumber: 'MH 02 CZ 4411',
      ownerName: 'Priya Deshmukh',
      mobileNumber: '+91 98200 11223',
      vehicleType: 'Car',
      slotNumber: 'A2',
      entryTime: new Date(now - 300 * 60 * 1000).toISOString(),
      exitTime: new Date(now - 120 * 60 * 1000).toISOString(),
      durationMinutes: 180,
      durationFormatted: '3h 0m',
      baseFee: 60,
      overstayPenalty: 0,
      discount: 0,
      totalFee: 60,
      paymentMethod: 'UPI',
      receiptId: 'RCP-2026-0881',
      processedBy: 'Operator Rajesh'
    },
    {
      id: 'hist_2',
      vehicleNumber: 'DL 08 X 7711',
      ownerName: 'Amitabh Sen',
      mobileNumber: '+91 99100 44556',
      vehicleType: 'SUV',
      slotNumber: 'B1',
      entryTime: new Date(now - 450 * 60 * 1000).toISOString(),
      exitTime: new Date(now - 210 * 60 * 1000).toISOString(),
      durationMinutes: 240,
      durationFormatted: '4h 0m',
      baseFee: 120,
      overstayPenalty: 0,
      discount: 0,
      totalFee: 120,
      paymentMethod: 'Card',
      receiptId: 'RCP-2026-0882',
      processedBy: 'Operator Rajesh'
    },
    {
      id: 'hist_3',
      vehicleNumber: 'TS 09 EV 9090',
      ownerName: 'Kavita Reddy',
      mobileNumber: '+91 94400 99887',
      vehicleType: 'EV',
      slotNumber: 'EV2',
      entryTime: new Date(now - 200 * 60 * 1000).toISOString(),
      exitTime: new Date(now - 80 * 60 * 1000).toISOString(),
      durationMinutes: 120,
      durationFormatted: '2h 0m',
      baseFee: 30,
      overstayPenalty: 0,
      discount: 3,
      totalFee: 27,
      paymentMethod: 'Wallet',
      receiptId: 'RCP-2026-0883',
      processedBy: 'Admin Main'
    }
  ];
};

// Initial Reservations
const generateInitialReservations = () => {
  const now = Date.now();
  return [
    {
      id: 'res_1',
      reservationId: 'RES-88219',
      ownerName: 'Dr. Suresh Mehta',
      mobileNumber: '+91 98210 55443',
      vehicleNumber: 'MH 14 GE 0001',
      vehicleType: 'Car',
      slotNumber: 'A5',
      startTime: new Date(now - 10 * 60 * 1000).toISOString(),
      expiryTime: new Date(now + 20 * 60 * 1000).toISOString(),
      status: 'Active',
      notes: 'Doctor on Emergency Call',
      reservationFee: 50
    },
    {
      id: 'res_2',
      reservationId: 'RES-88220',
      ownerName: 'Neha Kapoor',
      mobileNumber: '+91 97110 88990',
      vehicleNumber: 'HR 26 DQ 7788',
      vehicleType: 'EV',
      slotNumber: 'EV3',
      startTime: new Date(now - 5 * 60 * 1000).toISOString(),
      expiryTime: new Date(now + 25 * 60 * 1000).toISOString(),
      status: 'Active',
      notes: 'Scheduled EV Rapid Charge',
      reservationFee: 50
    }
  ];
};

// Initial EV Chargers
const generateInitialEVStations = () => {
  return [
    { chargerId: 'EV-CHG-01', stationName: 'UltraFast DC Charger 1', slotNumber: 'EV1', powerKw: 50, status: 'Charging', activeVehicleNumber: 'DL 01 EV 2026', energyDeliveredKwh: 18.4, sessionTimeMins: 45, tariffPerKwh: 15 },
    { chargerId: 'EV-CHG-02', stationName: 'UltraFast DC Charger 2', slotNumber: 'EV2', powerKw: 50, status: 'Available', activeVehicleNumber: null, energyDeliveredKwh: 0, sessionTimeMins: 0, tariffPerKwh: 15 },
    { chargerId: 'EV-CHG-03', stationName: 'AC Fast Charger 3', slotNumber: 'EV3', powerKw: 22, status: 'Available', activeVehicleNumber: null, energyDeliveredKwh: 0, sessionTimeMins: 0, tariffPerKwh: 12 },
    { chargerId: 'EV-CHG-04', stationName: 'AC Fast Charger 4', slotNumber: 'EV4', powerKw: 22, status: 'Available', activeVehicleNumber: null, energyDeliveredKwh: 0, sessionTimeMins: 0, tariffPerKwh: 12 },
    { chargerId: 'EV-CHG-05', stationName: 'AC Standard Charger 5', slotNumber: 'EV5', powerKw: 11, status: 'Available', activeVehicleNumber: null, energyDeliveredKwh: 0, sessionTimeMins: 0, tariffPerKwh: 10 },
    { chargerId: 'EV-CHG-06', stationName: 'AC Standard Charger 6', slotNumber: 'EV6', powerKw: 11, status: 'Maintenance', activeVehicleNumber: null, energyDeliveredKwh: 0, sessionTimeMins: 0, tariffPerKwh: 10 }
  ];
};

// Initial Notifications
const generateInitialNotifications = () => {
  const now = Date.now();
  return [
    {
      id: 'notif_1',
      title: '🚨 Overstay Alert Triggered',
      message: 'Vehicle MH 04 BK 5521 (Bike) at Slot C5 exceeded 4 hours duration limit.',
      type: 'OVERSTAY',
      read: false,
      timestamp: new Date(now - 15 * 60 * 1000).toISOString(),
      vehicleNumber: 'MH 04 BK 5521',
      slotNumber: 'C5'
    },
    {
      id: 'notif_2',
      title: '⚡ EV Charging Session Started',
      message: 'Vehicle DL 01 EV 2026 started 50kW Fast Charging at EV1.',
      type: 'INFO',
      read: false,
      timestamp: new Date(now - 45 * 60 * 1000).toISOString(),
      vehicleNumber: 'DL 01 EV 2026',
      slotNumber: 'EV1'
    },
    {
      id: 'notif_3',
      title: '📅 New Slot Reserved',
      message: 'Slot A5 reserved by Dr. Suresh Mehta (MH 14 GE 0001). Expires in 20 mins.',
      type: 'RESERVATION',
      read: true,
      timestamp: new Date(now - 10 * 60 * 1000).toISOString(),
      slotNumber: 'A5'
    }
  ];
};

// Load or initialize helper
export const getStoredData = (key, fallbackFn) => {
  try {
    const item = localStorage.getItem(key);
    if (item) return JSON.parse(item);
  } catch (e) {
    console.error(`Error loading ${key} from storage:`, e);
  }
  const fallbackData = fallbackFn();
  localStorage.setItem(key, JSON.stringify(fallbackData));
  return fallbackData;
};

export const setStoredData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Error saving ${key} to storage:`, e);
  }
};

// Initializer
export const initializeDataStore = () => {
  const slots = getStoredData(STORAGE_KEYS.SLOTS, generateInitialSlots);
  const vehicles = getStoredData(STORAGE_KEYS.VEHICLES, () => generateInitialVehicles(slots));
  const history = getStoredData(STORAGE_KEYS.HISTORY, generateInitialHistory);
  const reservations = getStoredData(STORAGE_KEYS.RESERVATIONS, generateInitialReservations);
  const evStations = getStoredData(STORAGE_KEYS.EV_STATIONS, generateInitialEVStations);
  const notifications = getStoredData(STORAGE_KEYS.NOTIFICATIONS, generateInitialNotifications);

  return { slots, vehicles, history, reservations, evStations, notifications };
};
