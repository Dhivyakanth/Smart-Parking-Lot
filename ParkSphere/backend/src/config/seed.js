/**
 * ParkSphere Seed Script - Populates MongoDB with the initial parking layout,
 * EV chargers and demo users. Run with: npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const ParkingSlot = require('../models/ParkingSlot');
const EVStation = require('../models/EVStation');
const User = require('../models/User');

const zones = [
  { prefix: 'A', name: 'Zone A (Ground Floor)', count: 10, type: 'Standard', rate: 20 },
  { prefix: 'B', name: 'Zone B (VIP / SUV)', count: 10, type: 'VIP', rate: 30 },
  { prefix: 'C', name: 'Zone C (Compact / Bikes)', count: 10, type: 'Standard', rate: 10 },
  { prefix: 'EV', name: 'EV Hub (Fast Charging)', count: 6, type: 'EV', rate: 15 },
  { prefix: 'D', name: 'Zone D (Heavy Vehicles)', count: 4, type: 'Standard', rate: 60 }
];

const generateSlots = () => {
  const slots = [];
  zones.forEach(z => {
    for (let i = 1; i <= z.count; i++) {
      slots.push({
        slotNumber: `${z.prefix}${i}`,
        zone: z.name,
        status: 'Available',
        type: z.type,
        hourlyRate: z.rate,
        vehicleTypeAllowed: z.prefix === 'EV' ? ['EV'] : z.prefix === 'C' ? ['Bike', 'Car'] : z.prefix === 'D' ? ['Bus', 'Truck', 'Van'] : ['Car', 'SUV', 'EV'],
        isEVCharging: z.prefix === 'EV'
      });
    }
  });
  return slots;
};

const evStations = [
  { chargerId: 'EV-CHG-01', stationName: 'UltraFast DC Charger 1', slotNumber: 'EV1', powerKw: 50, tariffPerKwh: 15 },
  { chargerId: 'EV-CHG-02', stationName: 'UltraFast DC Charger 2', slotNumber: 'EV2', powerKw: 50, tariffPerKwh: 15 },
  { chargerId: 'EV-CHG-03', stationName: 'AC Fast Charger 3', slotNumber: 'EV3', powerKw: 22, tariffPerKwh: 12 },
  { chargerId: 'EV-CHG-04', stationName: 'AC Fast Charger 4', slotNumber: 'EV4', powerKw: 22, tariffPerKwh: 12 },
  { chargerId: 'EV-CHG-05', stationName: 'AC Standard Charger 5', slotNumber: 'EV5', powerKw: 11, tariffPerKwh: 10 },
  { chargerId: 'EV-CHG-06', stationName: 'AC Standard Charger 6', slotNumber: 'EV6', powerKw: 11, status: 'Offline', tariffPerKwh: 10 }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/parksphere_db');
    console.log('MongoDB Connected:', mongoose.connection.host);

    await ParkingSlot.deleteMany({});
    await ParkingSlot.insertMany(generateSlots());
    console.log(`✅ Seeded ${generateSlots().length} parking slots`);

    await EVStation.deleteMany({});
    await EVStation.insertMany(evStations);
    console.log(`✅ Seeded ${evStations.length} EV chargers`);

    // Demo users are opt-in only (SEED_DEMO_USERS=true) - never ship known credentials
    if (process.env.SEED_DEMO_USERS === 'true') {
      await User.deleteMany({ email: { $in: ['admin@parksphere.ai', 'operator@parksphere.ai'] } });
      await User.create({ name: 'Admin Main', email: 'admin@parksphere.ai', password: 'password123', role: 'Admin' });
      await User.create({ name: 'Operator Rajesh', email: 'operator@parksphere.ai', password: 'password123', role: 'Operator' });
      console.log('⚠️  Seeded DEMO users (admin/operator@parksphere.ai — password123). For local testing only!');
    } else {
      const removed = await User.deleteMany({ email: { $in: ['admin@parksphere.ai', 'operator@parksphere.ai'] } });
      console.log(`🔒 Demo users skipped${removed.deletedCount ? ` (${removed.deletedCount} stale demo account(s) removed)` : ''}. Use "npm run create-admin" instead.`);
    }

    console.log('🌱 Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
