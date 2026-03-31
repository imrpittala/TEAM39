const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { initDB } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

// Start server after DB init
async function start() {
  await initDB();

  // Load routes after DB is initialized
  const authRoutes = require('./routes/auth');
  const weekRoutes = require('./routes/weeks');
  const entryRoutes = require('./routes/entries');
  const reportRoutes = require('./routes/reports');
  const userRoutes = require('./routes/users');

  app.use('/api/auth', authRoutes);
  app.use('/api/weeks', weekRoutes);
  app.use('/api/entries', entryRoutes);
  app.use('/api/reports', reportRoutes);
  app.use('/api/users', userRoutes);

  app.listen(PORT, () => {
    console.log(`\n🚀 Synergia API Server running on http://localhost:${PORT}`);
    console.log(`   Environment: ${process.env.NODE_ENV || 'development'}\n`);
  });
}

start().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
