/**
 * Creates or promotes an Admin account using credentials from .env.
 * Usage: npm run create-admin
 *
 * Required env vars: ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const PASSWORD_RULE = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

const run = async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error('Missing ADMIN_NAME / ADMIN_EMAIL / ADMIN_PASSWORD in .env');
    process.exit(1);
  }

  if (!PASSWORD_RULE.test(ADMIN_PASSWORD)) {
    console.error('ADMIN_PASSWORD must be at least 8 characters with letters and numbers');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = ADMIN_EMAIL.trim().toLowerCase();
    const existing = await User.findOne({ email });

    if (existing) {
      existing.name = ADMIN_NAME.trim();
      existing.password = ADMIN_PASSWORD; // pre-save hook hashes it
      existing.role = 'Admin';
      await existing.save();
      console.log(`✅ Existing user ${email} promoted/updated to Admin`);
    } else {
      await User.create({ name: ADMIN_NAME.trim(), email, password: ADMIN_PASSWORD, role: 'Admin' });
      console.log(`✅ Admin created: ${email}`);
    }

    process.exit(0);
  } catch (err) {
    console.error('create-admin failed:', err.message);
    process.exit(1);
  }
};

run();
