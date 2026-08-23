const mongoose = require('mongoose');

const parkingHistorySchema = new mongoose.Schema({
  vehicleNumber: { type: String, required: true },
  ownerName: { type: String, required: true },
  mobileNumber: { type: String },
  vehicleType: { type: String, required: true },
  slotNumber: { type: String, required: true },
  entryTime: { type: Date, required: true },
  exitTime: { type: Date, required: true },
  durationMinutes: { type: Number, required: true },
  durationFormatted: { type: String, required: true },
  baseFee: { type: Number, required: true },
  overstayPenalty: { type: Number, default: 0 },
  evChargingFee: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  totalFee: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['Cash', 'UPI', 'Card', 'Wallet'], default: 'UPI' },
  receiptId: { type: String, required: true },
  processedBy: { type: String, default: 'System Operator' }
}, { timestamps: true });

module.exports = mongoose.model('ParkingHistory', parkingHistorySchema);
