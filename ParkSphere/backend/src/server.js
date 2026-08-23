const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const startCronJobs = require('./services/cronJobs');
const { globalLimiter } = require('./middleware/rateLimiters');

dotenv.config();

// Fail fast - never run with insecure defaults
if (!process.env.JWT_SECRET) {
  console.error('FATAL: JWT_SECRET is not defined in .env - refusing to start.');
  process.exit(1);
}

const app = express();

app.set('trust proxy', 1);

// Security headers
app.use(helmet());

// CORS locked to known frontend origins only
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map(o => o.trim())
  .filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

// Middleware
app.use(globalLimiter);
app.use(cookieParser());
app.use(express.json());

// Connect Database
connectDB();

// Start Cron Tasks
startCronJobs();

// Auth routes (login/register carry their own strict limiter inside the router)
app.use('/api/auth', require('./routes/auth'));

// Protected API routes - valid JWT required for everything below
const { protect } = require('./middleware/authMiddleware');
app.use('/api/slots', protect, require('./routes/slots'));
app.use('/api/vehicles', protect, require('./routes/vehicles'));
app.use('/api/history', protect, require('./routes/history'));
app.use('/api/reservations', protect, require('./routes/reservations'));
app.use('/api/ev', protect, require('./routes/ev'));
app.use('/api/notifications', protect, require('./routes/notifications'));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'ParkSphere AI Smart Parking SaaS API',
    timestamp: new Date().toISOString()
  });
});

// Root Route
app.get('/', (req, res) => {
  res.send('🚗 ParkSphere AI - Next-Gen Smart Parking Management API Server Running.');
});

// JSON error handler (keeps CORS rejections and rate limits as clean JSON)
app.use((err, req, res, next) => {
  const status = err.status || (err.message?.includes('CORS') ? 403 : 500);
  res.status(status).json({ message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 ParkSphere AI Backend API running on port ${PORT}`);
});
