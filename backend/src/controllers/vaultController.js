const progressModel = require('../models/progressModel');
const levelModel = require('../models/levelModel');
const campaignModel = require('../models/campaignModel');
const userModel = require('../models/userModel');
const { caesarDecrypt } = require('../services/caesarCipher');
const { normalizeAnswer } = require('../services/validationService');
const db = require('../config/database');

/**
 * Submit word guess for final vault
 */
const submitWord = async (req, res) => {
  const connection = await db.getConnection();
  
  try {
    const { word } = req.body;
    const userId = req.user.id;
    const campaignId = 1; // Default campaign for MVP

    // Get all levels for the campaign
    const allLevels = await levelModel.findByCampaign(campaignId);
    
    // Filter levels 1-5 (exclude final vault level 6)
    const puzzleLevels = allLevels.filter(l => l.level_number >= 1 && l.level_number <= 5);
    
    // Get completed level IDs
    const completedLevelIds = await progressModel.getCompletedLevelIds(userId);
    
    // Check if all 5 letters are collected
    const collectedLetters = puzzleLevels.filter(l => completedLevelIds.includes(l.id));
    
    if (collectedLetters.length < 5) {
      return res.status(403).json({
        success: false,
        error: 'Collect all 5 letters before accessing the vault',
        code: 'INSUFFICIENT_LETTERS',
        data: {
          collected: collectedLetters.length,
          required: 5
        }
      });
    }

    // Get campaign shift value
    const shiftValue = await campaignModel.getShiftValue(campaignId);
    
    if (shiftValue === null) {
      return res.status(500).json({
        success: false,
        error: 'Campaign configuration error',
        code: 'CAMPAIGN_CONFIG_ERROR'
      });
    }

    // Get collected letters in order
    const progressRecords = await progressModel.findByUser(userId);
    const encryptedLetters = [];
    
    for (const progress of progressRecords) {
      const level = puzzleLevels.find(l => l.id === progress.level_id);
      if (level && level.letter_reward) {
        encryptedLetters.push(level.letter_reward);
      }
    }

    // Decrypt the letters
    const decryptedWord = encryptedLetters.map(letter => 
      caesarDecrypt(letter, shiftValue)
    ).join('');

    // Compare with submitted word (case-insensitive)
    if (normalizeAnswer(word) !== normalizeAnswer(decryptedWord)) {
      return res.status(400).json({
        success: false,
        error: 'Incorrect word. Keep trying!',
        code: 'INVALID_WORD'
      });
    }

    // Find the final vault level (level 6)
    const vaultLevel = allLevels.find(l => l.level_number === 6);
    
    if (!vaultLevel) {
      return res.status(500).json({
        success: false,
        error: 'Vault level not found',
        code: 'VAULT_LEVEL_NOT_FOUND'
      });
    }

    // Check if vault already completed
    const vaultCompleted = await progressModel.exists(userId, vaultLevel.id);
    
    if (vaultCompleted) {
      const user = await userModel.findById(userId);
      return res.json({
        success: true,
        message: 'Vault already unlocked!',
        data: {
          score: 0,
          totalScore: user.score,
          alreadyCompleted: true
        }
      });
    }

    // Start transaction
    await connection.beginTransaction();

    try {
      // Mark vault as complete
      await progressModel.create(userId, vaultLevel.id, connection);

      // Award 500 points for vault completion
      const user = await userModel.findById(userId);
      const newScore = user.score + 500;
      await userModel.updateScore(userId, newScore);

      // Commit transaction
      await connection.commit();

      res.json({
        success: true,
        data: {
          score: 500,
          totalScore: newScore,
          message: "Congratulations! You've unlocked the vault!"
        }
      });
    } catch (error) {
      // Rollback transaction on error
      await connection.rollback();
      throw error;
    }
  } catch (error) {
    console.error('Vault submission error:', error);
    res.status(500).json({
      success: false,
      error: 'Error processing vault submission',
      code: 'VAULT_SUBMISSION_FAILED'
    });
  } finally {
    connection.release();
  }
};

module.exports = {
  submitWord
};
