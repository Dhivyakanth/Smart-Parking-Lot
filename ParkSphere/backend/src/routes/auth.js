const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  refreshSession,
  logoutUser,
  getUserProfile,
  changePassword,
  createUserByAdmin
} = require('../controllers/authController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { authLimiter } = require('../middleware/rateLimiters');

router.post('/register', authLimiter, registerUser);
router.post('/login', authLimiter, loginUser);
router.post('/refresh', refreshSession);
router.post('/logout', logoutUser);

router.get('/profile', protect, getUserProfile);
router.put('/password', protect, authLimiter, changePassword);
router.post('/users', protect, adminOnly, createUserByAdmin);

module.exports = router;
