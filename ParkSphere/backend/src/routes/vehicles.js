const express = require('express');
const router = express.Router();
const { getActiveVehicles } = require('../controllers/vehicleController');

router.get('/', getActiveVehicles);

module.exports = router;
