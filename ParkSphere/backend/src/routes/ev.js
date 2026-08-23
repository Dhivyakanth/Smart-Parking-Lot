const express = require('express');
const router = express.Router();
const { getEVStations, toggleSession } = require('../controllers/evController');

router.get('/', getEVStations);
router.post('/toggle', toggleSession);

module.exports = router;
