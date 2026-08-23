const Vehicle = require('../models/Vehicle');

// GET /api/vehicles - All currently parked vehicles (Active + Overstayed)
exports.getActiveVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ status: { $in: ['Active', 'Overstayed'] } }).sort({ createdAt: -1 });
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
