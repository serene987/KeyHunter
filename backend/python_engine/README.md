# Python Cryptographic Engine

This module provides cryptographic operations for the CTF Story Game, including Caesar cipher encryption/decryption and puzzle validation.

## Features

- **Caesar Cipher**: Encrypt and decrypt text using Caesar cipher
- **Letter Encryption**: Encrypt individual letters for the key collection system
- **Puzzle Validation**: Validate user answers with normalization
- **Vault Validation**: Decrypt collected letters and validate the final word
- **Puzzle Generation**: Generate Caesar cipher puzzles and campaign letters

## Requirements

- Python 3.6 or higher
- No external dependencies (uses Python standard library only)

## Testing

Run the test suite:

```bash
python test_engine.py
```

## Usage from Node.js

The Python engine is called from Node.js via the `pythonEngine.js` service:

```javascript
const pythonEngine = require('./services/pythonEngine');

// Encrypt text
const encrypted = await pythonEngine.caesarEncrypt('HELLO', 3);
// Returns: 'KHOOR'

// Decrypt text
const decrypted = await pythonEngine.caesarDecrypt('KHOOR', 3);
// Returns: 'HELLO'

// Validate vault word
const result = await pythonEngine.validateVaultWord('QUEST', ['T', 'X', 'H', 'V', 'W'], 3);
// Returns: {valid: true, decrypted_word: 'QUEST'}
```

## CLI Usage

The engine can also be used directly from the command line:

```bash
# Encrypt text
python crypto_engine.py encrypt '{"text": "HELLO", "shift": 3}'

# Decrypt text
python crypto_engine.py decrypt '{"text": "KHOOR", "shift": 3}'

# Generate campaign letters
python crypto_engine.py generate_campaign_letters '{"secret_word": "QUEST", "shift": 3}'

# Validate vault word
python crypto_engine.py validate_vault '{"submitted_word": "QUEST", "encrypted_letters": ["T", "X", "H", "V", "W"], "shift": 3}'
```

## Campaign Configuration

For the MVP campaign "The Quest for Knowledge":
- **Secret Word**: QUEST
- **Shift Value**: 3
- **Encrypted Letters**: T, X, H, V, W
- **Decrypted Letters**: Q, U, E, S, T

## Operations

### encrypt
Encrypt text using Caesar cipher.

**Input**: `{text: string, shift: number}`  
**Output**: `{success: boolean, result: string}`

### decrypt
Decrypt text using Caesar cipher.

**Input**: `{text: string, shift: number}`  
**Output**: `{success: boolean, result: string}`

### encrypt_letter
Encrypt a single letter.

**Input**: `{letter: string, shift: number}`  
**Output**: `{success: boolean, result: string}`

### decrypt_word
Decrypt a word from encrypted letters.

**Input**: `{letters: string[], shift: number}`  
**Output**: `{success: boolean, result: string}`

### validate_answer
Validate user answer (case-insensitive, whitespace-trimmed).

**Input**: `{user_answer: string, correct_answer: string, case_sensitive: boolean}`  
**Output**: `{success: boolean, result: boolean}`

### validate_vault
Validate vault word submission.

**Input**: `{submitted_word: string, encrypted_letters: string[], shift: number}`  
**Output**: `{success: boolean, result: {valid: boolean, decrypted_word: string}}`

### generate_caesar_puzzle
Generate a Caesar cipher puzzle.

**Input**: `{plaintext: string, shift: number}`  
**Output**: `{success: boolean, result: {encrypted_text: string, shift: number, plaintext: string}}`

### generate_campaign_letters
Generate encrypted letters for a campaign.

**Input**: `{secret_word: string, shift: number}`  
**Output**: `{success: boolean, result: string[]}`
