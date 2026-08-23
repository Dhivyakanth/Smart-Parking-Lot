const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  reservationId: { type: String, required: true, unique: true },
  ownerName: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  vehicleNumber: { type: String, required: true },
  vehicleType: { type: String, required: true },
  slotNumber: { type: String, required: true },
  startTime: { type: Date, required: true },
  expiryTime: { type: Date, required: true }, // Auto releases after 30 minutes if unclaimed
  status: { 
    type: String, 
    enum: ['Active', 'Fulfilled', 'Cancelled', 'Expired'], 
    default: 'Active' 
  },
  notes: { type: String, default: '' },
  reservationFee: { type: Number, default: 50 }
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);
