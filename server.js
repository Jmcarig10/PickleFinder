const express = require('express');
const path = require('path');
const session = require('express-session');
const mysqlSession = require('express-mysql-session');
const { execute } = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const courtRoutes = require('./routes/courtRoutes');
const coachRoutes = require('./routes/coachRoutes');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Set up MySQL session store
const MySQLStore = mysqlSession(session);
const sessionStore = new MySQLStore({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'picklefinder'
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  key: 'picklefinder_session',
  secret: process.env.SESSION_SECRET || 'picklefinder-session-secret',
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    httpOnly: true,
    secure: false // Set to true if using HTTPS
  }
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/courts', courtRoutes);
app.use('/api/coaches', coachRoutes);

// Simple route to check authentication status
app.get('/api/auth/status', (req, res) => {
  if (req.session && req.session.user) {
    res.json({ authenticated: true, user: req.session.user });
  } else {
    res.json({ authenticated: false });
  }
});

// Serve static frontend files from the views directory
app.use(express.static(path.join(__dirname, 'views')));

// Home page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Login page
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

// Register page
app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'register.html'));
});

// Dashboard page (protected)
app.get('/dashboard', (req, res) => {
  if (req.session && req.session.user) {
    res.sendFile(path.join(__dirname, 'views', 'dashboard.html'));
  } else {
    res.redirect('/login');
  }
});

// Court Finder page
app.get('/courts', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'court-finder.html'));
});

// Coach Discovery page
app.get('/coaches', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'coach-discovery.html'));
});

// 404 handler
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// Start the server
app.listen(PORT, () => {
  console.log(`🍍 Pickle Finder server running at http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});