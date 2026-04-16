const db = require('../config/database');

/**
 * Find all levels for a specific campaign
 * @param campaignId - Campaign ID
 * @returns Array of levels
 */
const findByCampaign = async (campaignId) => {
  const [rows] = await db.query(
    'SELECT * FROM LEVELS WHERE campaign_id = ? ORDER BY level_number ASC',
    [campaignId]
  );
  
  return rows;
};

/**
 * Find level by ID
 * @param levelId - Level ID
 * @returns Level object or null if not found
 */
const findById = async (levelId) => {
  const [rows] = await db.query(
    'SELECT * FROM LEVELS WHERE id = ?',
    [levelId]
  );
  
  return rows.length > 0 ? rows[0] : null;
};

/**
 * Get letter reward for a specific level
 * @param levelId - Level ID
 * @returns Letter reward string
 */
const getLetterReward = async (levelId) => {
  const [rows] = await db.query(
    'SELECT letter_reward FROM LEVELS WHERE id = ?',
    [levelId]
  );
  
  return rows.length > 0 ? rows[0].letter_reward : null;
};

/**
 * Find level by campaign and level number
 * @param campaignId - Campaign ID
 * @param levelNumber - Level number (1-6)
 * @returns Level object or null if not found
 */
const findByNumber = async (campaignId, levelNumber) => {
  const [rows] = await db.query(
    'SELECT * FROM LEVELS WHERE campaign_id = ? AND level_number = ?',
    [campaignId, levelNumber]
  );
  
  return rows.length > 0 ? rows[0] : null;
};

module.exports = {
  findByCampaign,
  findById,
  getLetterReward,
  findByNumber
};
