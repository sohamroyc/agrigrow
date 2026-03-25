const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./routes/auth');
const scanRoutes = require('./routes/scan');
const recommendRoutes = require('./routes/recommend');
const schemesRoutes = require('./routes/schemes');
const communityRoutes = require('./routes/community');
const weatherRoutes = require('./routes/weather');
const chatRoutes = require('./routes/chat');

const app = express();

// Security & Parsing Middleware
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/scan', scanRoutes);
app.use('/api/recommend', recommendRoutes);
app.use('/api/schemes', schemesRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/chat', chatRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', app: 'AgriGrow AI Backend' }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

module.exports = app;
