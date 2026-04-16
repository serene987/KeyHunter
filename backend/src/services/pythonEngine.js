const { spawn } = require('child_process');
const path = require('path');

/**
 * Python Engine Service
 * Interfaces with the Python cryptographic engine for encryption/decryption operations
 */

const PYTHON_ENGINE_PATH = path.join(__dirname, '../../python_engine/crypto_engine.py');

/**
 * Execute Python engine operation
 * @param {string} operation - Operation to perform
 * @param {object} data - Operation parameters
 * @returns {Promise<any>} - Operation result
 */
function executePythonOperation(operation, data) {
  return new Promise((resolve, reject) => {
    console.log(`🐍 [Python Engine] Executing operation: ${operation}`);
    console.log(`📦 [Python Engine] Data:`, data);

    const python = spawn('python', [PYTHON_ENGINE_PATH, operation, JSON.stringify(data)]);
    
    let stdout = '';
    let stderr = '';

    python.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    python.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    python.on('close', (code) => {
      if (code !== 0) {
        console.error(`❌ [Python Engine] Error: ${stderr}`);
        reject(new Error(`Python engine failed with code ${code}: ${stderr}`));
        return;
      }

      try {
        const result = JSON.parse(stdout);
        
        if (!result.success) {
          console.error(`❌ [Python Engine] Operation failed: ${result.error}`);
          reject(new Error(result.error));
          return;
        }

        console.log(`✅ [Python Engine] Operation successful`);
        resolve(result.result);
      } catch (error) {
        console.error(`❌ [Python Engine] Failed to parse response: ${error.message}`);
        reject(new Error(`Failed to parse Python engine response: ${error.message}`));
      }
    });

    python.on('error', (error) => {
      console.error(`❌ [Python Engine] Failed to start: ${error.message}`);
      reject(new Error(`Failed to start Python engine: ${error.message}`));
    });
  });
}

/**
 * Encrypt text using Caesar cipher
 * @param {string} text - Text to encrypt
 * @param {number} shift - Shift value
 * @returns {Promise<string>} - Encrypted text
 */
async function caesarEncrypt(text, shift) {
  return executePythonOperation('encrypt', { text, shift });
}

/**
 * Decrypt text using Caesar cipher
 * @param {string} text - Text to decrypt
 * @param {number} shift - Shift value
 * @returns {Promise<string>} - Decrypted text
 */
async function caesarDecrypt(text, shift) {
  return executePythonOperation('decrypt', { text, shift });
}

/**
 * Encrypt a single letter
 * @param {string} letter - Letter to encrypt
 * @param {number} shift - Shift value
 * @returns {Promise<string>} - Encrypted letter
 */
async function encryptLetter(letter, shift) {
  return executePythonOperation('encrypt_letter', { letter, shift });
}

/**
 * Decrypt a word from encrypted letters
 * @param {string[]} letters - Array of encrypted letters
 * @param {number} shift - Shift value
 * @returns {Promise<string>} - Decrypted word
 */
async function decryptWord(letters, shift) {
  return executePythonOperation('decrypt_word', { letters, shift });
}

/**
 * Validate user answer
 * @param {string} userAnswer - User's submitted answer
 * @param {string} correctAnswer - Correct answer
 * @param {boolean} caseSensitive - Whether comparison should be case-sensitive
 * @returns {Promise<boolean>} - True if answer is correct
 */
async function validateAnswer(userAnswer, correctAnswer, caseSensitive = false) {
  return executePythonOperation('validate_answer', {
    user_answer: userAnswer,
    correct_answer: correctAnswer,
    case_sensitive: caseSensitive
  });
}

/**
 * Validate vault word submission
 * @param {string} submittedWord - User's submitted word
 * @param {string[]} encryptedLetters - Array of encrypted letters
 * @param {number} shift - Shift value
 * @returns {Promise<{valid: boolean, decrypted_word: string}>} - Validation result
 */
async function validateVaultWord(submittedWord, encryptedLetters, shift) {
  return executePythonOperation('validate_vault', {
    submitted_word: submittedWord,
    encrypted_letters: encryptedLetters,
    shift
  });
}

/**
 * Generate Caesar cipher puzzle
 * @param {string} plaintext - Text to encrypt
 * @param {number} shift - Shift value
 * @returns {Promise<{encrypted_text: string, shift: number, plaintext: string}>} - Puzzle data
 */
async function generateCaesarPuzzle(plaintext, shift) {
  return executePythonOperation('generate_caesar_puzzle', { plaintext, shift });
}

/**
 * Generate encrypted letters for a campaign
 * @param {string} secretWord - The secret word
 * @param {number} shift - Shift value
 * @returns {Promise<string[]>} - Array of encrypted letters
 */
async function generateCampaignLetters(secretWord, shift) {
  return executePythonOperation('generate_campaign_letters', {
    secret_word: secretWord,
    shift
  });
}

module.exports = {
  caesarEncrypt,
  caesarDecrypt,
  encryptLetter,
  decryptWord,
  validateAnswer,
  validateVaultWord,
  generateCaesarPuzzle,
  generateCampaignLetters
};
