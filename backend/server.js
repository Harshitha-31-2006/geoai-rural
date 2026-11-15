require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const connectDB = require(path.join(__dirname, 'src', 'config', 'db.js'));

const app = express();

// Connect to MongoDB & initialize default AP governance records
connectDB().then(() => {
  const initData = require(path.join(__dirname, 'src', 'config', 'initData.js'));
  initData();
});

// Middleware
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:3000',
  process.env.CORS_ORIGIN,
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (
      allowedOrigins.includes('*') ||
      allowedOrigins.includes(origin) ||
      /\.vercel\.app$/.test(origin) ||
      process.env.NODE_ENV !== 'production'
    ) {
      return callback(null, true);
    }
    if (process.env.CORS_ORIGIN && process.env.CORS_ORIGIN.split(',').map(s => s.trim()).includes(origin)) {
      return callback(null, true);
    }
    return callback(null, true);
  },
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Ensure DB is connected for serverless invocations
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('Database connection error in request middleware:', err.message);
    next(err);
  }
});

// Root welcome & API status
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'GeoAI Rural Governance Intelligence Platform API is running',
    health: '/api/health',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/auth', require(path.join(__dirname, 'src', 'routes', 'auth.js')));
app.use('/api/complaints', require(path.join(__dirname, 'src', 'routes', 'complaints.js')));
app.use('/api/dashboard', require(path.join(__dirname, 'src', 'routes', 'dashboard.js')));
app.use('/api/map', require(path.join(__dirname, 'src', 'routes', 'map.js')));
app.use('/api/schemes', require(path.join(__dirname, 'src', 'routes', 'schemes.js')));
app.use('/api/government-teams', require(path.join(__dirname, 'src', 'routes', 'teams.js')));
app.use('/api/ai', require(path.join(__dirname, 'src', 'routes', 'ai.js')));
app.use('/api/analytics', require(path.join(__dirname, 'src', 'routes', 'analytics.js')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'GeoAI Rural Platform API is running', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\n🌿 GeoAI Rural Platform Backend running on port ${PORT}`);
    console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`   API Base: http://localhost:${PORT}/api\n`);
  });
}

module.exports = app;
