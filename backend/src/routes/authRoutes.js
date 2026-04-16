const express = require('express');
const passport = require('../config/passport');
const authController = require('../controllers/authController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Traditional auth routes
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

// Google OAuth routes (server-side flow - not used with @react-oauth/google)
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', 
  passport.authenticate('google', { failureRedirect: 'http://localhost:5174/login?error=auth_failed' }),
  authController.googleCallback
);

// Google OAuth client-side flow (for @react-oauth/google)
router.post('/google/callback', authController.googleClientCallback);

// Protected route - get current user
router.get('/me', verifyToken, authController.getCurrentUser);

module.exports = router;
