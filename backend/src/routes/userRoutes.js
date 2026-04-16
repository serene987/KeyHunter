const express = require('express');
const userController = require('../controllers/userController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// All user routes require authentication
router.use(verifyToken);

// Get user progress (completed, accessible, locked levels)
router.get('/progress', userController.getProgress);

// Get collected encrypted letters
router.get('/letters', userController.getLetters);

// Get current user score
router.get('/score', userController.getScore);

module.exports = router;
