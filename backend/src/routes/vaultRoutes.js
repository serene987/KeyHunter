const express = require('express');
const vaultController = require('../controllers/vaultController');
const { verifyToken } = require('../middleware/auth');
const { validateVaultSubmission } = require('../middleware/validationMiddleware');

const router = express.Router();

// All vault routes require authentication
router.use(verifyToken);

// Submit word for final vault
router.post('/submit', validateVaultSubmission, vaultController.submitWord);

module.exports = router;
