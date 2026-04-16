const { sanitizeInput, validateLength } = require('../services/validationService');

/**
 * Validates level answer submission
 */
const validateSubmission = (req, res, next) => {
  const { answer } = req.body;

  // Check if answer is provided
  if (!answer || typeof answer !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Answer is required',
      code: 'MISSING_ANSWER'
    });
  }

  // Validate length
  if (!validateLength(answer, 1000)) {
    return res.status(400).json({
      success: false,
      error: 'Answer exceeds maximum length of 1000 characters',
      code: 'ANSWER_TOO_LONG'
    });
  }

  // Sanitize input
  req.body.answer = sanitizeInput(answer);
  
  next();
};

/**
 * Validates vault word submission
 */
const validateVaultSubmission = (req, res, next) => {
  const { word } = req.body;

  // Check if word is provided
  if (!word || typeof word !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Word is required',
      code: 'MISSING_WORD'
    });
  }

  // Validate length
  if (!validateLength(word, 100)) {
    return res.status(400).json({
      success: false,
      error: 'Word exceeds maximum length of 100 characters',
      code: 'WORD_TOO_LONG'
    });
  }

  // Sanitize input
  req.body.word = sanitizeInput(word);
  
  next();
};

module.exports = {
  validateSubmission,
  validateVaultSubmission
};
