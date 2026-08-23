const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ code: 'NO_TOKEN', message: 'Authentication required' });
  }

  const token = header.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ code: 'USER_GONE', message: 'Account no longer exists' });
    }

    return next();
  } catch (error) {
    return res.status(401).json({ code: 'INVALID_TOKEN', message: 'Session expired or invalid' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'Admin') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied. Admin role required.' });
};

module.exports = { protect, adminOnly };
