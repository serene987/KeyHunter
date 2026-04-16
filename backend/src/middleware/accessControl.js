const progressModel = require('../models/progressModel');
const levelModel = require('../models/levelModel');

/**
 * Middleware to verify user has access to a specific level
 * Enforces sequential level completion (Level N requires Level N-1 complete)
 */
const requireLevelAccess = async (req, res, next) => {
  try {
    const levelId = parseInt(req.params.id);
    const userId = req.user.id;

    // Get level details
    const level = await levelModel.findById(levelId);
    
    if (!level) {
      return res.status(404).json({
        success: false,
        error: 'Level not found',
        code: 'LEVEL_NOT_FOUND'
      });
    }

    // Level 1 is always accessible
    if (level.level_number === 1) {
      req.level = level;
      return next();
    }

    // Check if previous level is completed
    const previousLevel = await levelModel.findByNumber(level.campaign_id, level.level_number - 1);
    
    if (!previousLevel) {
      return res.status(500).json({
        success: false,
        error: 'Previous level not found',
        code: 'INVALID_LEVEL_SEQUENCE'
      });
    }

    const isPreviousCompleted = await progressModel.exists(userId, previousLevel.id);
    
    if (!isPreviousCompleted) {
      return res.status(403).json({
        success: false,
        error: `Complete Level ${level.level_number - 1} to unlock this level`,
        code: 'LEVEL_LOCKED'
      });
    }

    // User has access, attach level to request
    req.level = level;
    next();
  } catch (error) {
    console.error('Access control error:', error);
    res.status(500).json({
      success: false,
      error: 'Error checking level access',
      code: 'ACCESS_CHECK_FAILED'
    });
  }
};

module.exports = {
  requireLevelAccess
};
