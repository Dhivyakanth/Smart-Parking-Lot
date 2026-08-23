const EVStation = require('../models/EVStation');

// GET /api/ev
exports.getEVStations = async (req, res) => {
  try {
    const stations = await EVStation.find().sort({ chargerId: 1 });
    res.json(stations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/ev/toggle - Start/stop a charging session
exports.toggleSession = async (req, res) => {
  try {
    const { chargerId, vehicleNumber } = req.body;
    const station = await EVStation.findOne({ chargerId });

    if (!station) {
      return res.status(404).json({ message: 'Charger not found' });
    }

    if (station.status === 'Charging') {
      // Stop session
      station.status = 'Available';
      station.activeVehicleNumber = null;
      station.sessionStartTime = null;
      await station.save();
    } else if (station.status === 'Available') {
      // Start session
      station.status = 'Charging';
      station.activeVehicleNumber = vehicleNumber || 'Walk-in EV';
      station.sessionStartTime = new Date();
      station.energyDeliveredKwh = 0;
      station.totalSessions = (station.totalSessions || 0) + 1;
      await station.save();
    } else {
      return res.status(400).json({ message: `Charger is ${station.status} and cannot start a session` });
    }

    res.json(station);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
