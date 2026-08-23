const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  vehicleNumber: { type: String, required: true },
  ownerName: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  vehicleType: { 
    type: String, 
    enum: ['Bike', 'Car', 'SUV', 'Van', 'Bus', 'EV', 'Truck'],
    required: true 
  },
  vehicleColor: { type: String, default: '' },
  vehicleBrand: { type: String, default: '' },
  purposeOfVisit: { type: String, default: 'General' },
  entryGate: { type: String, default: 'Gate 1' },
  slotId: { type: mongoose.Schema.Types.ObjectId, ref: 'ParkingSlot', required: true },
  slotNumber: { type: String, required: true },
  entryTime: { type: Date, default: Date.now },
  exitTime: { type: Date },
  qrTicketCode: { type: String, required: true },
  status: { type: String, enum: ['Active', 'Exited', 'Overstayed'], default: 'Active' },
  isOverstayed: { type: Boolean, default: false },
  accumulatedFee: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
