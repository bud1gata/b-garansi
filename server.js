const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config();

const app = express();

// View engine setup (EJS - pure JS, no native compilation)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI, {
    dbName: 'wst-db'
  })
    .then(() => console.log('MongoDB Connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));
} else {
  console.warn('Warning: MONGO_URI is not set in .env');
}

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'API is running',
    dbConnected: mongoose.connection.readyState === 1
  });
});

// API Routes
const auth = require('./routes/auth');
const items = require('./routes/items');
const services = require('./routes/services');
const admin = require('./routes/admin');
const pages = require('./routes/pages');

app.use('/api/auth', auth);
app.use('/api/items', items);
app.use('/api/services', services);
app.use('/api/admin', admin);

// Web UI Routes
app.use('/', pages);

// Error handler (ensures Multer and API errors return clean JSON on /api/*)
app.use((err, req, res, next) => {
  if (req.originalUrl.startsWith('/api')) {
    return res.status(err.status || 400).json({
      success: false,
      error: err.message || 'Server Error'
    });
  }
  res.status(err.status || 500).render('pages/not-found', {
    title: 'Error - Warranty & Service Tracker',
    message: err.message || 'Something went wrong',
    pageScript: null
  });
});

// 404 fallback
app.use((req, res) => {
  if (req.originalUrl.startsWith('/api')) {
    return res.status(404).json({ success: false, error: 'Route not found' });
  }
  res.status(404).render('pages/not-found', {
    title: 'Page Not Found - Warranty & Service Tracker',
    message: 'The page you are looking for does not exist.',
    pageScript: null
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
