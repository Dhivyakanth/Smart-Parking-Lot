const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');

const REFRESH_COOKIE = 'parksphere_rt';
const PASSWORD_RULE = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
const PASSWORD_MESSAGE = 'Password must be at least 8 characters long and contain both letters and numbers';

const getRefreshDays = () => parseInt(process.env.REFRESH_TOKEN_TTL_DAYS || '7', 10);

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

const validatePassword = (password) => {
  if (!password || typeof password !== 'string' || !PASSWORD_RULE.test(password)) {
    throw Object.assign(new Error(PASSWORD_MESSAGE), { statusCode: 400 });
  }
};

// Issue an access token (short-lived JWT) + rotating refresh token (httpOnly cookie)
const issueSession = async (req, res, user) => {
  const accessToken = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_TTL || '15m' }
  );

  const raw = crypto.randomBytes(64).toString('hex');
  const days = getRefreshDays();

  await RefreshToken.create({
    user: user._id,
    tokenHash: RefreshToken.hash(raw),
    userAgent: (req.headers['user-agent'] || '').slice(0, 200),
    ip: req.ip || '',
    expiresAt: new Date(Date.now() + days * 24 * 60 * 60 * 1000)
  });

  res.cookie(REFRESH_COOKIE, raw, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/auth',
    maxAge: days * 24 * 60 * 60 * 1000
  });

  return accessToken;
};

const clearRefreshCookie = (res) =>
  res.clearCookie(REFRESH_COOKIE, { path: '/api/auth' });

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    // Role is NEVER taken from the client - self-service signups are always Operator
    try {
      validatePassword(password);
    } catch (err) {
      return res.status(err.statusCode).json({ message: err.message });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ name: name.trim(), email: normalizedEmail, password, role: 'Operator' });

    const accessToken = await issueSession(req, res, user);
    res.status(201).json({ accessToken, user: publicUser(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: String(email).trim().toLowerCase() });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const accessToken = await issueSession(req, res, user);
    res.json({ accessToken, user: publicUser(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Rotate the refresh token & mint a new access token
exports.refreshSession = async (req, res) => {
  try {
    const raw = req.cookies?.[REFRESH_COOKIE];
    if (!raw) {
      return res.status(401).json({ code: 'NO_SESSION', message: 'No active session' });
    }

    const doc = await RefreshToken.findOne({ tokenHash: RefreshToken.hash(raw) }).populate('user');

    if (!doc || !doc.user) {
      clearRefreshCookie(res);
      return res.status(401).json({ code: 'INVALID_SESSION', message: 'Session expired or revoked' });
    }

    // Rotation: single-use refresh tokens
    await doc.deleteOne();

    if (doc.expiresAt < new Date()) {
      clearRefreshCookie(res);
      return res.status(401).json({ code: 'EXPIRED_SESSION', message: 'Session expired' });
    }

    const accessToken = await issueSession(req, res, doc.user);
    res.json({ accessToken, user: publicUser(doc.user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.logoutUser = async (req, res) => {
  try {
    const raw = req.cookies?.[REFRESH_COOKIE];
    if (raw) {
      await RefreshToken.deleteMany({ tokenHash: RefreshToken.hash(raw) });
    }
    clearRefreshCookie(res);
    res.json({ message: 'Logged out successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserProfile = async (req, res) => {
  res.json(publicUser(req.user));
};

// Change own password - revokes every other session
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required' });
    }

    const isMatch = await req.user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    try {
      validatePassword(newPassword);
    } catch (err) {
      return res.status(err.statusCode).json({ message: err.message });
    }

    req.user.password = newPassword;
    await req.user.save();

    // Invalidate all sessions, then start a fresh one for this device
    await RefreshToken.deleteMany({ user: req.user._id });
    const accessToken = await issueSession(req, res, req.user);

    res.json({ message: 'Password updated', accessToken });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin-only staff management
exports.createUserByAdmin = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    if (role && !['Admin', 'Operator'].includes(role)) {
      return res.status(400).json({ message: 'Role must be Admin or Operator' });
    }

    try {
      validatePassword(password);
    } catch (err) {
      return res.status(err.statusCode).json({ message: err.message });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: role || 'Operator'
    });

    res.status(201).json({ user: publicUser(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
