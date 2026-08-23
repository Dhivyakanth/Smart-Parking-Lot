const express = require('express');
const router = express.Router();
const { getNotifications, markRead, clearAll } = require('../controllers/notificationController');

router.get('/', getNotifications);
router.patch('/:id/read', markRead);
router.delete('/', clearAll);

module.exports = router;
