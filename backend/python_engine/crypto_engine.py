#!/usr/bin/env python3
"""
CTF Story Game - Cryptographic Engine
Handles encryption, decryption, and puzzle validation
"""

import sys
import json
import string


class CaesarCipher:
    """Caesar cipher encryption and decryption"""
    
    @staticmethod
    def encrypt(text, shift):
        """
        Encrypt text using Caesar cipher
        
        Args:
            text (str): Plain text to encrypt
            shift (int): Number of positions to shift (positive for right shift)
            
        Returns:
            str: Encrypted text
        """
        result = []
        
        for char in text:
            if char.isupper():
                # Shift uppercase letters
                shifted = (ord(char) - ord('A') + shift) % 26
                result.append(chr(shifted + ord('A')))
            elif char.islower():
                # Shift lowercase letters
                shifted = (ord(char) - ord('a') + shift) % 26
                result.append(chr(shifted + ord('a')))
            else:
                # Keep non-alphabetic characters unchanged
                result.append(char)
        
        return ''.join(result)
    
    @staticmethod
    def decrypt(text, shift):
        """
        Decrypt text using Caesar cipher
        
        Args:
            text (str): Encrypted text
            shift (int): Number of positions to shift (same as encryption)
            
        Returns:
            str: Decrypted text
        """
        # Decryption is encryption with negative shift
        return CaesarCipher.encrypt(text, -shift)
    
    @staticmethod
    def encrypt_letter(letter, shift):
        """
        Encrypt a single letter
        
        Args:
            letter (str): Single letter to encrypt
            shift (int): Number of positions to shift
            
        Returns:
            str: Encrypted letter
        """
        if len(letter) != 1 or not letter.isalpha():
            raise ValueError("Input must be a single alphabetic character")
        
        return CaesarCipher.encrypt(letter, shift)
    
    @staticmethod
    def decrypt_word(letters, shift):
        """
        Decrypt a sequence of letters to form a word
        
        Args:
            letters (list): List of encrypted letters
            shift (int): Number of positions to shift
            
        Returns:
            str: Decrypted word
        """
        encrypted_word = ''.join(letters)
        return CaesarCipher.decrypt(encrypted_word, shift)


class PuzzleValidator:
    """Validates puzzle answers"""
    
    @staticmethod
    def normalize_answer(answer):
        """
        Normalize answer for comparison (lowercase, trim whitespace)
        
        Args:
            answer (str): User's answer
            
        Returns:
            str: Normalized answer
        """
        return answer.strip().lower()
    
    @staticmethod
    def validate_answer(user_answer, correct_answer, case_sensitive=False):
        """
        Validate user's answer against correct answer
        
        Args:
            user_answer (str): User's submitted answer
            correct_answer (str): Correct answer
            case_sensitive (bool): Whether comparison should be case-sensitive
            
        Returns:
            bool: True if answer is correct
        """
        if case_sensitive:
            return user_answer.strip() == correct_answer.strip()
        else:
            return PuzzleValidator.normalize_answer(user_answer) == \
                   PuzzleValidator.normalize_answer(correct_answer)
    
    @staticmethod
    def validate_vault_word(submitted_word, encrypted_letters, shift):
        """
        Validate the final vault word submission
        
        Args:
            submitted_word (str): User's submitted word
            encrypted_letters (list): List of encrypted letters collected
            shift (int): Caesar cipher shift value
            
        Returns:
            dict: {valid: bool, decrypted_word: str}
        """
        decrypted_word = CaesarCipher.decrypt_word(encrypted_letters, shift)
        is_valid = PuzzleValidator.validate_answer(submitted_word, decrypted_word)
        
        return {
            'valid': is_valid,
            'decrypted_word': decrypted_word
        }


class PuzzleGenerator:
    """Generates puzzle content"""
    
    @staticmethod
    def generate_caesar_puzzle(plaintext, shift):
        """
        Generate a Caesar cipher puzzle
        
        Args:
            plaintext (str): Text to encrypt
            shift (int): Caesar cipher shift value
            
        Returns:
            dict: {encrypted_text: str, shift: int, plaintext: str}
        """
        encrypted = CaesarCipher.encrypt(plaintext, shift)
        
        return {
            'encrypted_text': encrypted,
            'shift': shift,
            'plaintext': plaintext
        }
    
    @staticmethod
    def generate_campaign_letters(secret_word, shift):
        """
        Generate encrypted letters for a campaign
        
        Args:
            secret_word (str): The secret word (e.g., "QUEST")
            shift (int): Caesar cipher shift value
            
        Returns:
            list: List of encrypted letters
        """
        letters = []
        for letter in secret_word.upper():
            if letter.isalpha():
                encrypted = CaesarCipher.encrypt_letter(letter, shift)
                letters.append(encrypted)
        
        return letters


def handle_request(operation, data):
    """
    Handle incoming requests from Node.js backend
    
    Args:
        operation (str): Operation to perform
        data (dict): Operation parameters
        
    Returns:
        dict: Operation result
    """
    try:
        if operation == 'encrypt':
            text = data.get('text', '')
            shift = data.get('shift', 0)
            result = CaesarCipher.encrypt(text, shift)
            return {'success': True, 'result': result}
        
        elif operation == 'decrypt':
            text = data.get('text', '')
            shift = data.get('shift', 0)
            result = CaesarCipher.decrypt(text, shift)
            return {'success': True, 'result': result}
        
        elif operation == 'encrypt_letter':
            letter = data.get('letter', '')
            shift = data.get('shift', 0)
            result = CaesarCipher.encrypt_letter(letter, shift)
            return {'success': True, 'result': result}
        
        elif operation == 'decrypt_word':
            letters = data.get('letters', [])
            shift = data.get('shift', 0)
            result = CaesarCipher.decrypt_word(letters, shift)
            return {'success': True, 'result': result}
        
        elif operation == 'validate_answer':
            user_answer = data.get('user_answer', '')
            correct_answer = data.get('correct_answer', '')
            case_sensitive = data.get('case_sensitive', False)
            result = PuzzleValidator.validate_answer(user_answer, correct_answer, case_sensitive)
            return {'success': True, 'result': result}
        
        elif operation == 'validate_vault':
            submitted_word = data.get('submitted_word', '')
            encrypted_letters = data.get('encrypted_letters', [])
            shift = data.get('shift', 0)
            result = PuzzleValidator.validate_vault_word(submitted_word, encrypted_letters, shift)
            return {'success': True, 'result': result}
        
        elif operation == 'generate_caesar_puzzle':
            plaintext = data.get('plaintext', '')
            shift = data.get('shift', 0)
            result = PuzzleGenerator.generate_caesar_puzzle(plaintext, shift)
            return {'success': True, 'result': result}
        
        elif operation == 'generate_campaign_letters':
            secret_word = data.get('secret_word', '')
            shift = data.get('shift', 0)
            result = PuzzleGenerator.generate_campaign_letters(secret_word, shift)
            return {'success': True, 'result': result}
        
        else:
            return {'success': False, 'error': f'Unknown operation: {operation}'}
    
    except Exception as e:
        return {'success': False, 'error': str(e)}


def main():
    """Main entry point for CLI usage"""
    if len(sys.argv) < 2:
        print(json.dumps({'success': False, 'error': 'No operation specified'}))
        sys.exit(1)
    
    try:
        # Read JSON input from stdin or command line
        if len(sys.argv) == 2:
            # Read from stdin
            input_data = json.loads(sys.stdin.read())
        else:
            # Parse from command line arguments
            input_data = json.loads(sys.argv[2])
        
        operation = sys.argv[1]
        result = handle_request(operation, input_data)
        print(json.dumps(result))
    
    except json.JSONDecodeError as e:
        print(json.dumps({'success': False, 'error': f'Invalid JSON: {str(e)}'}))
        sys.exit(1)
    except Exception as e:
        print(json.dumps({'success': False, 'error': str(e)}))
        sys.exit(1)


if __name__ == '__main__':
    main()
