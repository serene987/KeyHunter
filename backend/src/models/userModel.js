const db = require('../config/database');

const userModel = {
  // Create new user
  create: async (userData) => {
    const { username, email, password_hash } = userData;
    const [result] = await db.query(
      'INSERT INTO USERS (username, email, password_hash) VALUES (?, ?, ?)',
      [username, email, password_hash]
    );
    return result.insertId;
  },

  // Find user by ID
  findById: async (id) => {
    const [rows] = await db.query('SELECT * FROM USERS WHERE id = ?', [id]);
    return rows[0];
  },

  // Find user by email
  findByEmail: async (email) => {
    const [rows] = await db.query('SELECT * FROM USERS WHERE email = ?', [email]);
    return rows[0];
  },

  // Find user by username
  findByUsername: async (username) => {
    const [rows] = await db.query('SELECT * FROM USERS WHERE username = ?', [username]);
    return rows[0];
  },

  // Update user score
  updateScore: async (userId, score) => {
    await db.query('UPDATE USERS SET score = ? WHERE id = ?', [score, userId]);
  },

  // Get all users (for leaderboard)
  getAll: async () => {
    const [rows] = await db.query('SELECT id, username, email, score, created_at FROM USERS ORDER BY score DESC');
    return rows;
  }
};

module.exports = userModel;
