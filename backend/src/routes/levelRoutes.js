const express = require('express');
const levelController = require('../controllers/levelController');
const { verifyToken } = require('../middleware/auth');
const { requireLevelAccess } = require('../middleware/accessControl');
const { submissionRateLimit } = require('../middleware/rateLimitMiddleware');
const { validateSubmission } = require('../middleware/validationMiddleware');

const router = express.Router();

// All level routes require authentication
router.use(verifyToken);

// Get accessible levels for user
router.get('/', levelController.getAccessibleLevels);

// Hidden endpoint for Level 3
router.get('/secret-endpoint', levelController.getHiddenEndpoint);

// Get specific level details (requires access control)
router.get('/:id', requireLevelAccess, levelController.getLevelDetails);

// Submit answer for a level (requires access control, rate limiting, and validation)
router.post(
  '/:id/submit',
  requireLevelAccess,
  submissionRateLimit,
  validateSubmission,
  levelController.submitAnswer
);

module.exports = router;
