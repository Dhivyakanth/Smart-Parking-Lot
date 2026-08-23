const mongoose = require('mongoose');

const evStationSchema = new mongoose.Schema({
  chargerId: { type: String, required: true, unique: true },
  stationName: { type: String, required: true },
  slotNumber: { type: String, required: true },
  powerKw: { type: Number, default: 22 }, // Fast DC 22kW / 50kW
  status: { type: String, enum: ['Available', 'Charging', 'Fault', 'Offline'], default: 'Available' },
  activeVehicleNumber: { type: String, default: null },
  sessionStartTime: { type: Date, default: null },
  energyDeliveredKwh: { type: Number, default: 0 },
  tariffPerKwh: { type: Number, default: 12 },
  totalSessions: { type: Number, default: 0 },
  totalRevenue: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('EVStation', evStationSchema);
