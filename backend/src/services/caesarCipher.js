/**
 * Caesar Cipher Service
 * Provides encryption and decryption functions using Caesar cipher algorithm
 */

/**
 * Encrypts text using Caesar cipher with the specified shift value
 * @param text - The text to encrypt
 * @param shift - The number of positions to shift (positive integer)
 * @returns The encrypted text
 */
const caesarEncrypt = (text, shift) => {
  return text.split('').map(char => {
    // Check if character is a letter
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0);
      
      // Determine if uppercase (65-90) or lowercase (97-122)
      const base = code >= 65 && code <= 90 ? 65 : 97;
      
      // Apply Caesar shift with wrap-around
      return String.fromCharCode(((code - base + shift) % 26) + base);
    }
    
    // Return non-letter characters unchanged
    return char;
  }).join('');
};

/**
 * Decrypts text using Caesar cipher with the specified shift value
 * @param text - The encrypted text to decrypt
 * @param shift - The shift value used for encryption
 * @returns The decrypted text
 */
const caesarDecrypt = (text, shift) => {
  // Decryption is encryption with negative shift (or 26 - shift)
  return caesarEncrypt(text, 26 - shift);
};

/**
 * Encrypts a single letter using Caesar cipher
 * @param letter - The letter to encrypt (single character)
 * @param shift - The number of positions to shift
 * @returns The encrypted letter
 */
const encryptLetter = (letter, shift) => {
  if (letter.length !== 1) {
    throw new Error('encryptLetter expects a single character');
  }
  return caesarEncrypt(letter, shift);
};

module.exports = {
  caesarEncrypt,
  caesarDecrypt,
  encryptLetter
};
