const mongoose = require('mongoose');

const parkingSlotSchema = new mongoose.Schema({
  slotNumber: { type: String, required: true, unique: true },
  zone: { type: String, required: true }, // e.g. 'Zone A', 'Zone B', 'Zone C', 'EV Hub'
  floor: { type: Number, default: 1 },
  status: { 
    type: String, 
    enum: ['Available', 'Occupied', 'Reserved', 'Maintenance'], 
    default: 'Available' 
  },
  type: { 
    type: String, 
    enum: ['Standard', 'EV', 'VIP', 'Handicapped'], 
    default: 'Standard' 
  },
  vehicleTypeAllowed: [{ 
    type: String, 
    enum: ['Bike', 'Car', 'SUV', 'Van', 'Bus', 'EV', 'Truck'] 
  }],
  currentVehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', default: null },
  hourlyRate: { type: Number, default: 20 },
  isEVCharging: { type: Boolean, default: false },
  lastStatusChange: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('ParkingSlot', parkingSlotSchema);
