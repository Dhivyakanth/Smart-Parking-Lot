const ParkingSlot = require('../models/ParkingSlot');
const Vehicle = require('../models/Vehicle');
const ParkingHistory = require('../models/ParkingHistory');
const Notification = require('../models/Notification');
const { calculateParkingFee } = require('../services/pricingEngine');
const { findOptimalSlot } = require('../services/slotAllocator');

// GET all parking slots
exports.getAllSlots = async (req, res) => {
  try {
    const slots = await ParkingSlot.find().sort({ slotNumber: 1 });
    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Slot Status (Admin)
exports.updateSlotStatus = async (req, res) => {
  try {
    const { slotNumber, status } = req.body;
    const slot = await ParkingSlot.findOneAndUpdate(
      { slotNumber },
      { status, lastStatusChange: Date.now() },
      { new: true }
    );
    res.json(slot);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Register Vehicle Entry
exports.registerVehicleEntry = async (req, res) => {
  try {
    const { vehicleNumber, ownerName, mobileNumber, vehicleType, vehicleColor, vehicleBrand, purposeOfVisit, entryGate } = req.body;

    // Duplicate check: vehicle already parked
    const existing = await Vehicle.findOne({
      vehicleNumber: vehicleNumber.toUpperCase(),
      status: { $in: ['Active', 'Overstayed'] }
    });
    if (existing) {
      return res.status(400).json({ message: `Vehicle ${vehicleNumber.toUpperCase()} is already currently parked in Slot ${existing.slotNumber}!` });
    }

    const availableSlots = await ParkingSlot.find({ status: 'Available' });
    const allocatedSlot = findOptimalSlot(availableSlots, vehicleType);

    if (!allocatedSlot) {
      return res.status(400).json({ message: 'No available parking slots matching criteria' });
    }

    const qrCode = `PKSP-${vehicleNumber.replace(/\s+/g, '').toUpperCase()}-${allocatedSlot.slotNumber}-${Math.floor(1000 + Math.random() * 9000)}`;

    const vehicle = await Vehicle.create({
      vehicleNumber: vehicleNumber.toUpperCase(),
      ownerName,
      mobileNumber,
      vehicleType,
      vehicleColor,
      vehicleBrand,
      purposeOfVisit,
      entryGate,
      slotId: allocatedSlot._id,
      slotNumber: allocatedSlot.slotNumber,
      qrTicketCode: qrCode
    });

    // Update Slot status
    await ParkingSlot.findByIdAndUpdate(allocatedSlot._id, {
      status: 'Occupied',
      currentVehicle: vehicle._id
    });

    await Notification.create({
      title: '🚘 Vehicle Entry Registered',
      message: `${vehicle.vehicleNumber} (${vehicle.vehicleType}) parked in Slot ${allocatedSlot.slotNumber}`,
      type: 'INFO',
      vehicleNumber: vehicle.vehicleNumber,
      slotNumber: allocatedSlot.slotNumber
    });

    res.status(201).json({ vehicle, allocatedSlot });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Process Vehicle Exit
exports.processVehicleExit = async (req, res) => {
  try {
    const { vehicleId, paymentMethod = 'UPI' } = req.body;
    const vehicle = await Vehicle.findById(vehicleId);

    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    const exitTime = new Date();
    const feeCalculation = calculateParkingFee({
      vehicleType: vehicle.vehicleType,
      entryTime: vehicle.entryTime,
      exitTime
    });

    const receiptId = `RCP-${exitTime.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const historyRecord = await ParkingHistory.create({
      vehicleNumber: vehicle.vehicleNumber,
      ownerName: vehicle.ownerName,
      mobileNumber: vehicle.mobileNumber,
      vehicleType: vehicle.vehicleType,
      slotNumber: vehicle.slotNumber,
      entryTime: vehicle.entryTime,
      exitTime,
      durationMinutes: feeCalculation.totalMinutes,
      durationFormatted: feeCalculation.durationFormatted,
      baseFee: feeCalculation.baseFee,
      overstayPenalty: feeCalculation.overstayPenalty,
      discount: feeCalculation.discount,
      totalFee: feeCalculation.totalFee,
      paymentMethod,
      receiptId
    });

    // Free up parking slot
    await ParkingSlot.findOneAndUpdate({ slotNumber: vehicle.slotNumber }, {
      status: 'Available',
      currentVehicle: null
    });

    // Delete active vehicle record
    await Vehicle.findByIdAndDelete(vehicleId);

    await Notification.create({
      title: '✅ Vehicle Exited Successfully',
      message: `${vehicle.vehicleNumber} cleared Slot ${vehicle.slotNumber}. Fee collected: ₹${historyRecord.totalFee}`,
      type: 'SUCCESS',
      vehicleNumber: vehicle.vehicleNumber,
      slotNumber: vehicle.slotNumber
    });

    res.json({ message: 'Vehicle exit processed', history: historyRecord });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
