const levelModel = require('../models/levelModel');
const progressModel = require('../models/progressModel');
const userModel = require('../models/userModel');
const { validateAnswer } = require('../services/validationService');
const db = require('../config/database');

/**
 * Get accessible levels for authenticated user
 */
const getAccessibleLevels = async (req, res) => {
  try {
    const userId = req.user.id;
    const campaignId = 1; // Default campaign for MVP

    // Get all levels for the campaign
    const allLevels = await levelModel.findByCampaign(campaignId);
    
    // Get completed level IDs
    const completedLevelIds = await progressModel.getCompletedLevelIds(userId);
    
    // Build response with accessibility info
    const levels = allLevels.map(level => {
      const completed = completedLevelIds.includes(level.id);
      
      // Determine if level is accessible
      let accessible = false;
      if (level.level_number === 1) {
        accessible = true; // Level 1 always accessible
      } else {
        // Check if previous level is completed
        const previousLevel = allLevels.find(l => l.level_number === level.level_number - 1);
        if (previousLevel && completedLevelIds.includes(previousLevel.id)) {
          accessible = true;
        }
      }

      return {
        id: level.id,
        level_number: level.level_number,
        title: level.title,
        completed,
        accessible
      };
    });

    res.json({
      success: true,
      data: levels
    });
  } catch (error) {
    console.error('Get accessible levels error:', error);
    res.status(500).json({
      success: false,
      error: 'Error retrieving levels',
      code: 'LEVELS_FETCH_FAILED'
    });
  }
};

/**
 * Get specific level details
 */
const getLevelDetails = async (req, res) => {
  try {
    const level = req.level; // Attached by accessControl middleware
    const userId = req.user.id;

    // Check if level is already completed
    const completed = await progressModel.exists(userId, level.id);

    res.json({
      success: true,
      data: {
        id: level.id,
        level_number: level.level_number,
        title: level.title,
        question: level.question,
        hint: level.hint,
        completed
      }
    });
  } catch (error) {
    console.error('Get level details error:', error);
    res.status(500).json({
      success: false,
      error: 'Error retrieving level details',
      code: 'LEVEL_DETAILS_FETCH_FAILED'
    });
  }
};

/**
 * Submit answer for a level
 */
const submitAnswer = async (req, res) => {
  const connection = await db.getConnection();
  
  try {
    const { answer } = req.body;
    const level = req.level; // Attached by accessControl middleware
    const userId = req.user.id;

    // Validate answer
    if (!validateAnswer(answer, level.answer)) {
      return res.status(400).json({
        success: false,
        error: 'Incorrect answer. Try again!',
        code: 'INVALID_ANSWER'
      });
    }

    // Check if already completed
    const alreadyCompleted = await progressModel.exists(userId, level.id);
    if (alreadyCompleted) {
      return res.json({
        success: true,
        message: 'Level already completed',
        data: {
          letter: level.letter_reward,
          alreadyCompleted: true
        }
      });
    }

    // Start transaction
    await connection.beginTransaction();

    try {
      // Create progress record
      await progressModel.create(userId, level.id, connection);

      // Update user score (+100 points)
      const user = await userModel.findById(userId);
      const newScore = user.score + 100;
      await userModel.updateScore(userId, newScore);

      // Commit transaction
      await connection.commit();

      res.json({
        success: true,
        data: {
          letter: level.letter_reward,
          score: 100,
          totalScore: newScore,
          message: 'Correct! You earned a letter.'
        }
      });
    } catch (error) {
      // Rollback transaction on error
      await connection.rollback();
      throw error;
    }
  } catch (error) {
    console.error('Submit answer error:', error);
    res.status(500).json({
      success: false,
      error: 'Error processing submission',
      code: 'SUBMISSION_FAILED'
    });
  } finally {
    connection.release();
  }
};

/**
 * Hidden endpoint for Level 3
 */
const getHiddenEndpoint = async (req, res) => {
  try {
    const userId = req.user.id;
    const campaignId = 1; // Default campaign for MVP

    // Find Level 3
    const level3 = await levelModel.findByNumber(campaignId, 3);
    
    if (!level3) {
      return res.status(404).json({
        success: false,
        error: 'Level not found',
        code: 'LEVEL_NOT_FOUND'
      });
    }

    // Check if user has access to Level 3 (Level 2 must be completed)
    const level2 = await levelModel.findByNumber(campaignId, 2);
    if (level2) {
      const level2Completed = await progressModel.exists(userId, level2.id);
      if (!level2Completed) {
        return res.status(403).json({
          success: false,
          error: 'Complete Level 2 to access this endpoint',
          code: 'LEVEL_LOCKED'
        });
      }
    }

    // Check if already completed
    const alreadyCompleted = await progressModel.exists(userId, level3.id);
    if (alreadyCompleted) {
      return res.json({
        success: true,
        data: {
          letter: level3.letter_reward,
          message: 'You already found the hidden endpoint!',
          alreadyCompleted: true
        }
      });
    }

    // Mark Level 3 as complete
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      await progressModel.create(userId, level3.id, connection);

      // Update user score (+100 points)
      const user = await userModel.findById(userId);
      const newScore = user.score + 100;
      await userModel.updateScore(userId, newScore);

      await connection.commit();

      res.json({
        success: true,
        data: {
          letter: level3.letter_reward,
          score: 100,
          totalScore: newScore,
          message: 'You found the hidden endpoint!'
        }
      });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Hidden endpoint error:', error);
    res.status(500).json({
      success: false,
      error: 'Error processing request',
      code: 'HIDDEN_ENDPOINT_FAILED'
    });
  }
};

module.exports = {
  getAccessibleLevels,
  getLevelDetails,
  submitAnswer,
  getHiddenEndpoint
};
