const rateLimit = require('express-rate-limit');

// Global light limiter - protects against general flooding (frontend polls ~12 req/min)
const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many requests, please slow down.' }
});

// Strict limiter ONLY for credential-bearing endpoints.
// Deliberately NOT applied to /auth/refresh or /auth/logout:
// silent session restores must never burn the brute-force budget.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: { message: 'Too many attempts. Please try again in 15 minutes.' }
});

module.exports = { globalLimiter, authLimiter };
