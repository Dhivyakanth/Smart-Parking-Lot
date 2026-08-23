const express = require('express');
const router = express.Router();
const { getHistory, deleteRecord, clearAll } = require('../controllers/historyController');
const { adminOnly } = require('../middleware/authMiddleware');

router.get('/', getHistory);
router.delete('/:id', adminOnly, deleteRecord);
router.delete('/', adminOnly, clearAll);

module.exports = router;
