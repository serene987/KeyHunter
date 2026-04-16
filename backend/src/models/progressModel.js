const db = require('../config/database');

/**
 * Find all completed levels for a user
 * @param userId - User ID
 * @returns Array of progress records
 */
const findByUser = async (userId) => {
  const [rows] = await db.query(
    'SELECT * FROM PROGRESS WHERE user_id = ? ORDER BY completed_at ASC',
    [userId]
  );
  
  return rows;
};

/**
 * Create a progress record (mark level as complete)
 * @param userId - User ID
 * @param levelId - Level ID
 * @param connection - Optional database connection for transactions
 * @returns Created progress record
 */
const create = async (userId, levelId, connection = null) => {
  const database = connection || db;
  
  const [result] = await database.query(
    'INSERT INTO PROGRESS (user_id, level_id) VALUES (?, ?)',
    [userId, levelId]
  );
  
  // Fetch and return the created progress record
  const [rows] = await database.query(
    'SELECT * FROM PROGRESS WHERE id = ?',
    [result.insertId]
  );
  
  return rows[0];
};

/**
 * Check if a user has completed a specific level
 * @param userId - User ID
 * @param levelId - Level ID
 * @returns True if completed, false otherwise
 */
const exists = async (userId, levelId) => {
  const [rows] = await db.query(
    'SELECT id FROM PROGRESS WHERE user_id = ? AND level_id = ?',
    [userId, levelId]
  );
  
  return rows.length > 0;
};

/**
 * Get all completed level IDs for a user
 * @param userId - User ID
 * @returns Array of level IDs
 */
const getCompletedLevelIds = async (userId) => {
  const [rows] = await db.query(
    'SELECT level_id FROM PROGRESS WHERE user_id = ? ORDER BY completed_at ASC',
    [userId]
  );
  
  return rows.map(row => row.level_id);
};

module.exports = {
  findByUser,
  create,
  exists,
  getCompletedLevelIds
};
