const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * Database seeding script for CTF Story Game
 * Creates default campaign "The Quest for Knowledge" with 6 levels
 */

async function seedDatabase() {
  let connection;
  
  try {
    console.log('🌱 Starting database seeding...');
    
    // Create database connection
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'ctf_game'
    });

    console.log('✅ Connected to database');

    // Check if campaign already exists
    const [existingCampaigns] = await connection.query(
      'SELECT id FROM CAMPAIGNS WHERE id = 1'
    );

    if (existingCampaigns.length > 0) {
      console.log('⚠️  Campaign already exists. Skipping seed.');
      return;
    }

    // Create default campaign
    console.log('📝 Creating campaign: The Quest for Knowledge');
    await connection.query(
      `INSERT INTO CAMPAIGNS (id, name, secret_word, shift_value) 
       VALUES (1, 'The Quest for Knowledge', 'QUEST', 3)`
    );
    console.log('✅ Campaign created');

    // Create levels
    console.log('📝 Creating levels...');
    
    const levels = [
      {
        campaign_id: 1,
        level_number: 1,
        title: 'The Beginning',
        question: 'Welcome, treasure hunter! Your first challenge is simple: find the hidden key in the page source. Look carefully at the HTML comments.',
        answer: 'START',
        letter_reward: 'T', // Q + 3 = T
        hint: 'View the page source (Ctrl+U or Cmd+Option+U) and look for HTML comments'
      },
      {
        campaign_id: 1,
        level_number: 2,
        title: "Caesar's Secret",
        question: 'The ancient Romans used a simple cipher to encode their messages. Decode this message to proceed: "Wkh vhfuhw zrug lv FLSKHU"',
        answer: 'The secret word is CIPHER',
        letter_reward: 'X', // U + 3 = X
        hint: 'Caesar cipher shifts each letter by a fixed number. Try different shift values!'
      },
      {
        campaign_id: 1,
        level_number: 3,
        title: 'The Hidden Path',
        question: 'Not all paths are visible to the naked eye. Sometimes you need to explore the network to find hidden endpoints. Can you discover the secret API endpoint?',
        answer: 'endpoint_discovered',
        letter_reward: 'H', // E + 3 = H
        hint: 'The endpoint is at /api/levels/secret-endpoint. Try accessing it!'
      },
      {
        campaign_id: 1,
        level_number: 4,
        title: 'Logic Gate',
        question: 'Three treasure chests stand before you. One contains gold, one contains silver, one is empty. The gold chest has a sign: "The silver is not here." The silver chest has a sign: "The empty chest is first." The empty chest has a sign: "The gold is not in the third chest." Only one sign tells the truth. Which chest contains the gold? (Answer: first, second, or third)',
        answer: 'third',
        letter_reward: 'V', // S + 3 = V
        hint: 'Try each possibility and see which one results in exactly one true statement'
      },
      {
        campaign_id: 1,
        level_number: 5,
        title: 'The Artifact',
        question: 'An ancient artifact has been discovered! Download the image and examine its hidden properties. The answer lies within the metadata.',
        answer: 'TREASURE',
        letter_reward: 'W', // T + 3 = W
        hint: 'Images can contain EXIF metadata. Use an online EXIF viewer or image properties tool'
      },
      {
        campaign_id: 1,
        level_number: 6,
        title: 'The Final Vault',
        question: 'You have collected all the encrypted letters. Use the knowledge from Level 2 to decrypt them and form the secret word that unlocks the vault.',
        answer: 'QUEST',
        letter_reward: '',
        hint: 'Remember the Caesar cipher from Level 2? Apply what you learned to decrypt your letters'
      }
    ];

    for (const level of levels) {
      await connection.query(
        `INSERT INTO LEVELS (campaign_id, level_number, title, question, answer, letter_reward, hint)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          level.campaign_id,
          level.level_number,
          level.title,
          level.question,
          level.answer,
          level.letter_reward,
          level.hint
        ]
      );
      console.log(`✅ Level ${level.level_number}: ${level.title}`);
    }

    console.log('🎉 Database seeding completed successfully!');
    console.log('');
    console.log('Campaign Details:');
    console.log('  Name: The Quest for Knowledge');
    console.log('  Secret Word: QUEST');
    console.log('  Shift Value: 3');
    console.log('  Encrypted Letters: T, X, H, V, W');
    console.log('  Decrypted Letters: Q, U, E, S, T');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    if (connection) {
      await connection.end();
      console.log('✅ Database connection closed');
    }
  }
}

// Run the seed function
seedDatabase()
  .then(() => {
    console.log('✅ Seed script completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Seed script failed:', error);
    process.exit(1);
  });
