const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['INFO', 'SUCCESS', 'WARNING', 'ALERT', 'OVERSTAY', 'RESERVATION'], 
    default: 'INFO' 
  },
  read: { type: Boolean, default: false },
  targetRole: { type: String, enum: ['All', 'Admin', 'Operator'], default: 'All' },
  vehicleNumber: { type: String, default: null },
  slotNumber: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
