const rateLimit = require('express-rate-limit');

/**
 * Rate limiter for level submissions
 * Limits to 10 submissions per minute per user
 */
const submissionRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // 10 requests per window
  keyGenerator: (req) => {
    // Rate limit per user ID if authenticated
    return req.user ? req.user.id.toString() : req.ip;
  },
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: 'Too many attempts. Please wait before trying again.',
      code: 'RATE_LIMIT_EXCEEDED'
    });
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

module.exports = {
  submissionRateLimit
};
