const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
};

// Register with email/password
const register = async (req, res) => {
  console.log('📝 Register request received:', { email: req.body.email, username: req.body.username });
  
  try {
    const { username, email, password } = req.body;

    // Validation
    if (!username || !email || !password) {
      console.log('❌ Registration failed: Missing fields');
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (password.length < 6) {
      console.log('❌ Registration failed: Password too short');
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Check if user already exists
    const existingUser = await userModel.findByEmail(email);
    if (existingUser) {
      console.log('❌ Registration failed: Email already exists');
      return res.status(400).json({ error: 'Email already registered' });
    }

    const existingUsername = await userModel.findByUsername(username);
    if (existingUsername) {
      console.log('❌ Registration failed: Username already taken');
      return res.status(400).json({ error: 'Username already taken' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    console.log('✅ Password hashed successfully');

    // Create user
    const userId = await userModel.create({
      username,
      email,
      password_hash
    });
    console.log('✅ User created with ID:', userId);

    const user = await userModel.findById(userId);

    // Generate token
    const token = generateToken(user);
    console.log('✅ JWT token generated');

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    });

    console.log('✅ Registration successful for:', email);
    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        score: user.score
      },
      token
    });
  } catch (error) {
    console.error('❌ Register error:', error);
    res.status(500).json({ error: 'Server error during registration' });
  }
};

// Login with email/password
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const user = await userModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check if user registered with OAuth (no password)
    if (!user.password_hash) {
      return res.status(400).json({ error: 'Please login with Google' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate token
    const token = generateToken(user);

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    });

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        score: user.score
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
};

// Google OAuth callback
const googleCallback = async (req, res) => {
  console.log('🔐 Google OAuth callback triggered');
  console.log('👤 User from Google:', req.user ? req.user.email : 'No user');
  
  try {
    const user = req.user;

    if (!user) {
      console.log('❌ No user found in request');
      return res.redirect(`${process.env.FRONTEND_URL}/login?error=no_user`);
    }

    // Generate token
    const token = generateToken(user);
    console.log('✅ JWT token generated for Google user');

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    });

    console.log('✅ Google authentication successful, redirecting to dashboard');
    // Redirect to frontend dashboard
    res.redirect(`${process.env.FRONTEND_URL}/dashboard?token=${token}`);
  } catch (error) {
    console.error('❌ Google callback error:', error);
    res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
  }
};

// Google OAuth client-side callback (for @react-oauth/google)
const googleClientCallback = async (req, res) => {
  console.log('🔐 Google client-side OAuth callback triggered');
  
  try {
    const { credential } = req.body;

    if (!credential) {
      console.log('❌ No credential provided');
      return res.status(400).json({ error: 'No credential provided' });
    }

    // Verify Google token
    const { OAuth2Client } = require('google-auth-library');
    const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    
    console.log('🔍 Verifying Google token...');
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();
    console.log('✅ Google token verified:', payload.email);

    const email = payload.email;
    const username = payload.name || email.split('@')[0];

    // Check if user exists
    let user = await userModel.findByEmail(email);

    if (!user) {
      console.log('📝 Creating new user from Google OAuth');
      // Create new user
      const userId = await userModel.create({
        username,
        email,
        password_hash: '' // No password for OAuth users
      });
      user = await userModel.findById(userId);
      console.log('✅ New user created:', user.id);
    } else {
      console.log('✅ Existing user found:', user.id);
    }

    // Generate JWT token
    const token = generateToken(user);
    console.log('✅ JWT token generated');

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    });

    console.log('✅ Google client authentication successful');
    res.json({
      success: true,
      message: 'Google authentication successful',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        score: user.score
      },
      token
    });
  } catch (error) {
    console.error('❌ Google client callback error:', error);
    res.status(500).json({ error: 'Google authentication failed', details: error.message });
  }
};

// Logout
const logout = (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logout successful' });
};

// Get current user
const getCurrentUser = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        score: user.score,
        created_at: user.created_at
      }
    });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  register,
  login,
  googleCallback,
  googleClientCallback,
  logout,
  getCurrentUser
};
