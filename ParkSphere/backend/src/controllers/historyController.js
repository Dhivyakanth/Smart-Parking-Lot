const ParkingHistory = require('../models/ParkingHistory');

// GET /api/history - All completed parking records (newest first)
exports.getHistory = async (req, res) => {
  try {
    const records = await ParkingHistory.find().sort({ createdAt: -1 }).limit(200);
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/history/:id - Admin removes a single billing record (route is admin-gated)
exports.deleteRecord = async (req, res) => {
  try {
    const record = await ParkingHistory.findByIdAndDelete(req.params.id);
    if (!record) {
      return res.status(404).json({ message: 'History record not found' });
    }
    res.json({ message: `Record ${record.receiptId} deleted` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/history - Admin clears the entire history table (route is admin-gated)
exports.clearAll = async (req, res) => {
  try {
    const result = await ParkingHistory.deleteMany({});
    res.json({ message: `${result.deletedCount} record(s) deleted`, deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
