const validator = require('validator');
const xss = require('xss');

/**
 * Validation Service
 * Provides input validation and sanitization functions
 */

/**
 * Sanitizes user input to prevent XSS and SQL injection
 * @param input - The user input to sanitize
 * @returns Sanitized input string
 */
const sanitizeInput = (input) => {
  // Trim whitespace
  let sanitized = input.trim();
  
  // Escape HTML to prevent XSS
  sanitized = xss(sanitized);
  
  // Escape special characters for additional safety
  sanitized = validator.escape(sanitized);
  
  return sanitized;
};

/**
 * Validates that input length does not exceed maximum
 * @param input - The input string to validate
 * @param maxLength - Maximum allowed length (default: 1000)
 * @returns True if valid, false otherwise
 */
const validateLength = (input, maxLength = 1000) => {
  return input.length <= maxLength;
};

/**
 * Normalizes answer for case-insensitive comparison
 * @param answer - The answer string to normalize
 * @returns Normalized answer (trimmed and lowercase)
 */
const normalizeAnswer = (answer) => {
  return answer.trim().toLowerCase();
};

/**
 * Validates answer against correct answer (case-insensitive)
 * @param submitted - The submitted answer
 * @param correct - The correct answer
 * @returns True if answers match, false otherwise
 */
const validateAnswer = (submitted, correct) => {
  return normalizeAnswer(submitted) === normalizeAnswer(correct);
};

module.exports = {
  sanitizeInput,
  validateLength,
  normalizeAnswer,
  validateAnswer
};
