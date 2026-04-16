const db = require('../config/database');

/**
 * Find campaign by ID
 * @param campaignId - Campaign ID
 * @returns Campaign object or null if not found
 */
const findById = async (campaignId) => {
  const [rows] = await db.query(
    'SELECT * FROM CAMPAIGNS WHERE id = ?',
    [campaignId]
  );
  
  return rows.length > 0 ? rows[0] : null;
};

/**
 * Get Caesar cipher shift value for a campaign
 * @param campaignId - Campaign ID
 * @returns Shift value or null if campaign not found
 */
const getShiftValue = async (campaignId) => {
  const [rows] = await db.query(
    'SELECT shift_value FROM CAMPAIGNS WHERE id = ?',
    [campaignId]
  );
  
  return rows.length > 0 ? rows[0].shift_value : null;
};

/**
 * Get secret word for a campaign
 * @param campaignId - Campaign ID
 * @returns Secret word or null if campaign not found
 */
const getSecretWord = async (campaignId) => {
  const [rows] = await db.query(
    'SELECT secret_word FROM CAMPAIGNS WHERE id = ?',
    [campaignId]
  );
  
  return rows.length > 0 ? rows[0].secret_word : null;
};

/**
 * Get default campaign (ID = 1 for MVP)
 * @returns Default campaign object
 */
const getDefaultCampaign = async () => {
  return findById(1);
};

module.exports = {
  findById,
  getShiftValue,
  getSecretWord,
  getDefaultCampaign
};
