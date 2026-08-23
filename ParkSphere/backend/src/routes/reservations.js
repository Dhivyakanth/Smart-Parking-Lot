const express = require('express');
const router = express.Router();
const { getReservations, createReservation, cancelReservation } = require('../controllers/reservationController');

router.get('/', getReservations);
router.post('/', createReservation);
router.patch('/:id/cancel', cancelReservation);

module.exports = router;
