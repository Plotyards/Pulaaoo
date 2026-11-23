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

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middlewares
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== 'production') {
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

// Mount API Routes
app.use('/api/bookings', bookingRoutes);
app.use('/api/shoots', shootRoutes);
app.use('/api/talents', talentRoutes);
app.use('/api/calculator', calculatorRoutes);
app.use('/api/case-studies', caseStudyRoutes);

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

app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`⚡ PULAA∞ MERN Backend Server running on port ${PORT}`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🚀 API Endpoints: /api/bookings, /api/shoots, /api/talents, /api/calculator`);
  console.log(`======================================================\n`);
});

export default app;
