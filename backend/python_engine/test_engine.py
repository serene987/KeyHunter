#!/usr/bin/env python3
"""
Test script for the crypto engine
"""

from crypto_engine import CaesarCipher, PuzzleValidator, PuzzleGenerator


def test_caesar_cipher():
    """Test Caesar cipher encryption and decryption"""
    print("Testing Caesar Cipher...")
    
    # Test basic encryption
    text = "HELLO"
    shift = 3
    encrypted = CaesarCipher.encrypt(text, shift)
    print(f"  Encrypt '{text}' with shift {shift}: {encrypted}")
    assert encrypted == "KHOOR", f"Expected 'KHOOR', got '{encrypted}'"
    
    # Test decryption
    decrypted = CaesarCipher.decrypt(encrypted, shift)
    print(f"  Decrypt '{encrypted}' with shift {shift}: {decrypted}")
    assert decrypted == text, f"Expected '{text}', got '{decrypted}'"
    
    # Test round-trip
    original = "The Quick Brown Fox"
    encrypted = CaesarCipher.encrypt(original, 13)
    decrypted = CaesarCipher.decrypt(encrypted, 13)
    assert decrypted == original, f"Round-trip failed: '{original}' != '{decrypted}'"
    
    print("  ✅ Caesar cipher tests passed!")


def test_campaign_letters():
    """Test campaign letter generation"""
    print("\nTesting Campaign Letter Generation...")
    
    secret_word = "QUEST"
    shift = 3
    letters = PuzzleGenerator.generate_campaign_letters(secret_word, shift)
    
    print(f"  Secret word: {secret_word}")
    print(f"  Shift: {shift}")
    print(f"  Encrypted letters: {letters}")
    
    expected = ["T", "X", "H", "V", "W"]  # Q+3=T, U+3=X, E+3=H, S+3=V, T+3=W
    assert letters == expected, f"Expected {expected}, got {letters}"
    
    # Test decryption
    decrypted = CaesarCipher.decrypt_word(letters, shift)
    print(f"  Decrypted word: {decrypted}")
    assert decrypted == secret_word, f"Expected '{secret_word}', got '{decrypted}'"
    
    print("  ✅ Campaign letter tests passed!")


def test_vault_validation():
    """Test vault word validation"""
    print("\nTesting Vault Validation...")
    
    encrypted_letters = ["T", "X", "H", "V", "W"]
    shift = 3
    correct_word = "QUEST"
    wrong_word = "WRONG"
    
    # Test correct word
    result = PuzzleValidator.validate_vault_word(correct_word, encrypted_letters, shift)
    print(f"  Validate '{correct_word}': {result}")
    assert result['valid'] == True, "Correct word should be valid"
    assert result['decrypted_word'] == correct_word, "Decrypted word should match"
    
    # Test wrong word
    result = PuzzleValidator.validate_vault_word(wrong_word, encrypted_letters, shift)
    print(f"  Validate '{wrong_word}': {result}")
    assert result['valid'] == False, "Wrong word should be invalid"
    
    # Test case insensitivity
    result = PuzzleValidator.validate_vault_word("quest", encrypted_letters, shift)
    print(f"  Validate 'quest' (lowercase): {result}")
    assert result['valid'] == True, "Should be case-insensitive"
    
    print("  ✅ Vault validation tests passed!")


def test_answer_validation():
    """Test answer validation"""
    print("\nTesting Answer Validation...")
    
    correct = "answer"
    
    # Test exact match
    assert PuzzleValidator.validate_answer("answer", correct) == True
    
    # Test case insensitivity
    assert PuzzleValidator.validate_answer("ANSWER", correct) == True
    assert PuzzleValidator.validate_answer("AnSwEr", correct) == True
    
    # Test whitespace trimming
    assert PuzzleValidator.validate_answer("  answer  ", correct) == True
    
    # Test wrong answer
    assert PuzzleValidator.validate_answer("wrong", correct) == False
    
    print("  ✅ Answer validation tests passed!")


def main():
    """Run all tests"""
    print("=" * 50)
    print("CTF Story Game - Crypto Engine Tests")
    print("=" * 50)
    
    try:
        test_caesar_cipher()
        test_campaign_letters()
        test_vault_validation()
        test_answer_validation()
        
        print("\n" + "=" * 50)
        print("✅ All tests passed!")
        print("=" * 50)
    except AssertionError as e:
        print(f"\n❌ Test failed: {e}")
        return 1
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")
        return 1
    
    return 0


if __name__ == '__main__':
    exit(main())
