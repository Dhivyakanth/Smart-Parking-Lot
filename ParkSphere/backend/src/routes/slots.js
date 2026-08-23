const express = require('express');
const router = express.Router();
const { getAllSlots, updateSlotStatus, registerVehicleEntry, processVehicleExit } = require('../controllers/parkingController');
const { adminOnly } = require('../middleware/authMiddleware');

router.get('/', getAllSlots);
router.post('/status', adminOnly, updateSlotStatus);
router.post('/entry', registerVehicleEntry);
router.post('/exit', processVehicleExit);

module.exports = router;
