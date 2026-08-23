const Reservation = require('../models/Reservation');
const ParkingSlot = require('../models/ParkingSlot');
const Notification = require('../models/Notification');

// GET /api/reservations
exports.getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 }).limit(100);
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/reservations - Reserve an available slot for 30 minutes
exports.createReservation = async (req, res) => {
  try {
    const { ownerName, mobileNumber, vehicleNumber, vehicleType, slotNumber, notes } = req.body;

    if (!ownerName || !mobileNumber || !vehicleNumber || !vehicleType || !slotNumber) {
      return res.status(400).json({ message: 'Missing required reservation fields' });
    }

    const targetSlot = await ParkingSlot.findOne({ slotNumber });
    if (!targetSlot) {
      return res.status(404).json({ message: 'Selected slot does not exist' });
    }

    if (targetSlot.status !== 'Available') {
      return res.status(400).json({ message: `Slot ${slotNumber} is currently ${targetSlot.status} and cannot be reserved.` });
    }

    const now = new Date();
    const expiry = new Date(now.getTime() + 30 * 60 * 1000); // Hold for 30 mins

    const reservation = await Reservation.create({
      reservationId: `RES-${Math.floor(10000 + Math.random() * 90000)}`,
      ownerName,
      mobileNumber,
      vehicleNumber: vehicleNumber.toUpperCase(),
      vehicleType,
      slotNumber,
      startTime: now,
      expiryTime: expiry,
      status: 'Active',
      notes: notes || 'Pre-booked slot',
      reservationFee: 50
    });

    await ParkingSlot.findOneAndUpdate(
      { slotNumber },
      { status: 'Reserved', lastStatusChange: Date.now() }
    );

    await Notification.create({
      title: '📅 New Slot Reserved',
      message: `Slot ${slotNumber} reserved by ${ownerName} (${reservation.vehicleNumber}). Expires in 30 mins.`,
      type: 'RESERVATION',
      slotNumber
    });

    res.status(201).json(reservation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH /api/reservations/:id/cancel - Cancel and free the slot
exports.cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    if (reservation.status !== 'Active') {
      return res.status(400).json({ message: `Reservation is already ${reservation.status}` });
    }

    reservation.status = 'Cancelled';
    await reservation.save();

    await ParkingSlot.findOneAndUpdate(
      { slotNumber: reservation.slotNumber, status: 'Reserved' },
      { status: 'Available', lastStatusChange: Date.now() }
    );

    await Notification.create({
      title: '❌ Reservation Cancelled',
      message: `Slot ${reservation.slotNumber} reservation (${reservation.vehicleNumber}) was cancelled.`,
      type: 'INFO',
      slotNumber: reservation.slotNumber
    });

    res.json(reservation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
