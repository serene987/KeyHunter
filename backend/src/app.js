const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('./config/passport');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');

console.log('📦 Loading Express app...');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

console.log('⚙️  Configuring middleware...');

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5174',
  credentials: true
}));
console.log(`✅ CORS configured for origin: ${process.env.FRONTEND_URL || 'http://localhost:5174'}`);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
console.log('✅ Body parsers configured');

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));
console.log('✅ Session middleware configured');

// Passport initialization
app.use(passport.initialize());
app.use(passport.session());
console.log('✅ Passport initialized');

// Serve static files (for Level 5 image)
app.use(express.static('public'));
console.log('✅ Static files configured');

// Health check route
app.get('/health', (req, res) => {
  console.log('🏥 Health check requested');
  res.json({ status: 'ok', message: 'CTF Story Game API is running' });
});

// Test database connection
const db = require('./config/database');
db.query('SELECT 1')
  .then(() => {
    console.log('✅ Database connection successful');
  })
  .catch((err) => {
    console.error('❌ Database connection failed:', err.message);
  });

// Routes
console.log('🛣️  Loading routes...');
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);
console.log('✅ Auth routes loaded at /api/auth');

const userRoutes = require('./routes/userRoutes');
app.use('/api/user', userRoutes);
console.log('✅ User routes loaded at /api/user');

const levelRoutes = require('./routes/levelRoutes');
app.use('/api/levels', levelRoutes);
console.log('✅ Level routes loaded at /api/levels');

const vaultRoutes = require('./routes/vaultRoutes');
app.use('/api/vault', vaultRoutes);
console.log('✅ Vault routes loaded at /api/vault');

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Error occurred:', err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

console.log('✅ Express app configured successfully');

module.exports = app;
