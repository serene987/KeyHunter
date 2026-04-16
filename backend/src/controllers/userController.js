const progressModel = require('../models/progressModel');
const levelModel = require('../models/levelModel');
const campaignModel = require('../models/campaignModel');

/**
 * Get user progress including completed levels, accessible levels, and completion percentage
 */
const getProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const campaignId = 1; // Default campaign for MVP

    // Get all levels for the campaign
    const allLevels = await levelModel.findByCampaign(campaignId);
    
    // Get completed level IDs
    const completedLevelIds = await progressModel.getCompletedLevelIds(userId);
    
    // Determine accessible levels
    const accessible = [];
    const locked = [];
    
    for (const level of allLevels) {
      if (level.level_number === 1) {
        // Level 1 is always accessible
        accessible.push(level.id);
      } else {
        // Check if previous level is completed
        const previousLevel = allLevels.find(l => l.level_number === level.level_number - 1);
        if (previousLevel && completedLevelIds.includes(previousLevel.id)) {
          accessible.push(level.id);
        } else {
          locked.push(level.id);
        }
      }
    }

    // Calculate completion percentage
    const completionPercentage = Math.round((completedLevelIds.length / allLevels.length) * 100);

    res.json({
      success: true,
      data: {
        completed: completedLevelIds,
        accessible,
        locked,
        completionPercentage
      }
    });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({
      success: false,
      error: 'Error retrieving progress',
      code: 'PROGRESS_FETCH_FAILED'
    });
  }
};

/**
 * Get collected encrypted letters in order of completion
 */
const getLetters = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get all progress records in order of completion
    const progressRecords = await progressModel.findByUser(userId);
    
    // Get letter rewards for completed levels
    const letters = [];
    for (const progress of progressRecords) {
      const letter = await levelModel.getLetterReward(progress.level_id);
      if (letter) {
        letters.push(letter);
      }
    }

    res.json({
      success: true,
      data: {
        letters,
        total: 5 // MVP has 5 levels with letters (excluding final vault)
      }
    });
  } catch (error) {
    console.error('Get letters error:', error);
    res.status(500).json({
      success: false,
      error: 'Error retrieving letters',
      code: 'LETTERS_FETCH_FAILED'
    });
  }
};

/**
 * Get current user score
 */
const getScore = async (req, res) => {
  try {
    const userId = req.user.id;
    const userModel = require('../models/userModel');
    
    const user = await userModel.findById(userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    res.json({
      success: true,
      data: {
        score: user.score
      }
    });
  } catch (error) {
    console.error('Get score error:', error);
    res.status(500).json({
      success: false,
      error: 'Error retrieving score',
      code: 'SCORE_FETCH_FAILED'
    });
  }
};

module.exports = {
  getProgress,
  getLetters,
  getScore
};
