const express = require('express');
const router = express.Router();
const { getAllSlots, updateSlotStatus, registerVehicleEntry, processVehicleExit } = require('../controllers/parkingController');

router.get('/', getAllSlots);
router.post('/status', updateSlotStatus);
router.post('/entry', registerVehicleEntry);
router.post('/exit', processVehicleExit);

module.exports = router;
