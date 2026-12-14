import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import { connectDB, getDbStatus } from './config/db.js';
import bookingRoutes from './routes/bookingRoutes.js';
import shootRoutes from './routes/shootRoutes.js';
import talentRoutes from './routes/talentRoutes.js';
import calculatorRoutes from './routes/calculatorRoutes.js';
import caseStudyRoutes from './routes/caseStudyRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import creatorRoutes from './routes/creatorRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import editorRoutes from './routes/editorRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import { memoryStore } from './store/memoryStore.js';
import { securityHeaders, createRateLimiter } from './middleware/production.js';
import { cacheMiddleware, invalidateCachePrefix } from './utils/cache.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// CORS origins from env + local dev defaults
const allowedOrigins = new Set(
  [
    ...(process.env.CORS_ORIGIN || '').split(','),
    process.env.CLIENT_URL || '',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5000',
    'http://localhost:3000'
  ]
    .map((o) => o.trim())
    .filter(Boolean)
);

// Middlewares
app.use(securityHeaders);
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(origin) || origin.endsWith('.vercel.app')) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
if (process.env.NODE_ENV !== 'production' && process.env.DISABLE_MORGAN !== 'true') {
  app.use(morgan('dev'));
}

// API Health Check & System Status
app.get('/api/health', (req, res) => {
  const dbStatus = getDbStatus();
  res.json({
    status: 'online',
    appName: 'PULAA∞ Creator API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    database: dbStatus
  });
});

// Rate limiters for sensitive endpoints
const otpLimiter = createRateLimiter({ windowMs: 60000, max: 15, message: 'Too many OTP requests. Please wait a minute.' });
const aiLimiter = createRateLimiter({ windowMs: 60000, max: 90, message: 'Too many AI requests. Please slow down.' });
const paymentLimiter = createRateLimiter({ windowMs: 60000, max: 30, message: 'Too many payment requests. Please wait a minute.' });

// Mount API Routes (with 30s TTL cache on read-heavy public catalog endpoints)
app.use('/api/services', (req, res, next) => {
  if (req.method !== 'GET') invalidateCachePrefix('/api/services');
  next();
}, cacheMiddleware(30000), serviceRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/creators/send-otp', otpLimiter);
app.use('/api/creators', creatorRoutes);
app.use('/api/ai', aiLimiter, aiRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/shoots', shootRoutes);
app.use('/api/talents', cacheMiddleware(30000), talentRoutes);
app.use('/api/calculator', calculatorRoutes);
app.use('/api/case-studies', cacheMiddleware(30000), caseStudyRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/editors', editorRoutes);
app.use('/api/payments', paymentLimiter, paymentRoutes);

// Coupon verification
app.post('/api/coupons/validate', (req, res) => {
  const { code, amount } = req.body;
  if (!code) return res.status(400).json({ success: false, message: 'Coupon code required' });

  const found = memoryStore.coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase());
  if (!found) {
    return res.status(404).json({ success: false, message: 'Invalid or expired coupon code' });
  }

  let discount = 0;
  if (found.type === 'flat') {
    discount = found.discount;
  } else if (found.type === 'percentage') {
    discount = Math.round(((amount || 0) * found.discount) / 100);
  }

  return res.json({
    success: true,
    code: found.code,
    discount,
    message: `Coupon ${found.code} applied! Saved ₹${discount}`
  });
});

// Serve Frontend Build in Production
const distPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(distPath));

// For SPA routing in production: any unknown route serves frontend index.html
app.get('*', (req, res, next) => {
  if (req.originalUrl.startsWith('/api')) {
    return res.status(404).json({ success: false, message: 'API route not found' });
  }
  const indexHtml = path.join(distPath, 'index.html');
  res.sendFile(indexHtml, (err) => {
    if (err) {
      res.status(200).send('PULAA∞ API is running. Build the frontend (`npm run build`) to serve client UI here.');
    }
  });
});

// Centralized error handling
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

const server = app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`⚡ PULAA∞ MERN Backend Server running on port ${PORT}`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🚀 API Endpoints: /api/bookings, /api/shoots, /api/talents, /api/calculator`);
  console.log(`======================================================\n`);
});

server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;

export default app;
