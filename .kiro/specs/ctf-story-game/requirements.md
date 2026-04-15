# Requirements Document

## Introduction

The CTF Story Game is a web-based, story-driven capture-the-flag treasure hunt application where users solve progressive puzzles to collect Caesar cipher encrypted letter keys that form a secret word. Players must decrypt the collected letters using knowledge gained from Level 2 (Caesar cipher) to unlock the final vault. The system provides secure authentication via OAuth, tracks user progress through multiple levels, validates puzzle solutions, and manages encrypted letter collection mechanics. The MVP includes 5 puzzle levels plus a final vault level, with architecture designed to support future expansion to multiple campaigns and advanced puzzle types.

## Glossary

- **CTF_Game_System**: The complete web application including frontend, backend, database, and authentication components
- **User**: An authenticated player who solves puzzles and progresses through levels
- **Level**: A single puzzle challenge that rewards a key upon successful completion
- **Key**: A single Caesar cipher encrypted letter awarded for completing a level; all keys together form an encrypted sequence
- **Secret_Word**: The valid English word formed by decrypting all collected letters in the correct order
- **Shift_Value**: The fixed Caesar cipher shift value applied to encrypt all letters in a campaign
- **Final_Vault**: The sixth and final level requiring all collected letters to be unscrambled into the Secret_Word to unlock
- **Campaign**: A collection of levels forming a complete story (MVP includes one campaign)
- **Progress_Tracker**: Component that records which levels each user has completed
- **OAuth_Provider**: External authentication service (Google or GitHub)
- **Submission**: User's answer attempt for a level puzzle
- **Access_Controller**: Component that enforces sequential level completion
- **Key_Validator**: Component that verifies word guesses against the Secret_Word for vault unlock

## Requirements

### Requirement 1: User Authentication

**User Story:** As a player, I want to log in securely using my Google or GitHub account, so that my progress is saved and protected.

#### Acceptance Criteria

1. THE CTF_Game_System SHALL support OAuth authentication via Google
2. THE CTF_Game_System SHALL support OAuth authentication via GitHub
3. WHEN a User successfully authenticates, THE CTF_Game_System SHALL create or retrieve the User record in the database
4. WHEN a User successfully authenticates, THE CTF_Game_System SHALL establish an authenticated session
5. THE CTF_Game_System SHALL store the OAuth provider ID and email for each User
6. WHEN an unauthenticated User attempts to access game levels, THE Access_Controller SHALL redirect to the login page

### Requirement 2: Level Access Control

**User Story:** As a game designer, I want players to complete levels sequentially, so that the game maintains its intended difficulty progression.

#### Acceptance Criteria

1. WHEN a User has not completed Level N, THE Access_Controller SHALL prevent access to Level N+1
2. THE Access_Controller SHALL allow access to Level 1 for all authenticated Users
3. WHEN a User completes Level N, THE Access_Controller SHALL grant access to Level N+1
4. THE CTF_Game_System SHALL display only accessible levels to each User
5. WHEN a User attempts to access a locked level directly, THE Access_Controller SHALL return an error message indicating the prerequisite level

### Requirement 3: Level Content Delivery

**User Story:** As a player, I want to view puzzle challenges for each level, so that I can attempt to solve them.

#### Acceptance Criteria

1. WHEN a User accesses an unlocked level, THE CTF_Game_System SHALL display the level number and puzzle question
2. THE CTF_Game_System SHALL provide an input field for submission on each level page
3. THE CTF_Game_System SHALL display the current level's story context
4. FOR Level 1, THE CTF_Game_System SHALL embed the key in an HTML comment within the page source
5. FOR Level 2, THE CTF_Game_System SHALL display Caesar cipher encoded text
6. FOR Level 3, THE CTF_Game_System SHALL provide hints about a hidden API endpoint
7. FOR Level 4, THE CTF_Game_System SHALL present a logic puzzle with conditional input requirements
8. FOR Level 5, THE CTF_Game_System SHALL provide a downloadable image containing metadata

### Requirement 4: Submission Validation

**User Story:** As a player, I want to submit my answers and receive immediate feedback, so that I know if I solved the puzzle correctly.

#### Acceptance Criteria

1. WHEN a User submits an answer, THE CTF_Game_System SHALL validate the submission against the stored correct answer
2. WHEN a submission is correct, THE CTF_Game_System SHALL return a success message
3. WHEN a submission is incorrect, THE CTF_Game_System SHALL return a failure message without revealing the correct answer
4. THE CTF_Game_System SHALL perform case-insensitive comparison for answer validation
5. THE CTF_Game_System SHALL trim whitespace from submissions before validation
6. WHEN a User submits an answer for an already completed level, THE CTF_Game_System SHALL indicate the level is already complete

### Requirement 5: Progress Tracking

**User Story:** As a player, I want my progress to be saved automatically, so that I can continue where I left off.

#### Acceptance Criteria

1. WHEN a User successfully completes a level, THE Progress_Tracker SHALL record the completion in the database
2. THE Progress_Tracker SHALL associate each completion record with the User ID and Level ID
3. WHEN a User logs in, THE CTF_Game_System SHALL retrieve and display all completed levels
4. THE CTF_Game_System SHALL display the User's current progress percentage
5. THE Progress_Tracker SHALL prevent duplicate completion records for the same User and Level combination

### Requirement 6: Key Collection System

**User Story:** As a player, I want to collect Caesar cipher encrypted letter keys when I complete levels, so that I can decrypt them to unlock the final vault.

#### Acceptance Criteria

1. WHEN a User completes Level 1, THE CTF_Game_System SHALL award a single Caesar cipher encrypted letter
2. WHEN a User completes Level 2, THE CTF_Game_System SHALL award a single Caesar cipher encrypted letter
3. WHEN a User completes Level 3, THE CTF_Game_System SHALL award a single Caesar cipher encrypted letter
4. WHEN a User completes Level 4, THE CTF_Game_System SHALL award a single Caesar cipher encrypted letter
5. WHEN a User completes Level 5, THE CTF_Game_System SHALL award a single Caesar cipher encrypted letter
6. THE CTF_Game_System SHALL encrypt all letters using the same fixed Shift_Value for the campaign
7. THE CTF_Game_System SHALL ensure all decrypted letters together form a valid English word
8. THE CTF_Game_System SHALL display all collected encrypted letters to the User
9. THE CTF_Game_System SHALL persist encrypted letter collection status in the database
10. THE CTF_Game_System SHALL present encrypted letters in the order they were collected, which corresponds to the correct decrypted word order

### Requirement 7: Final Vault Unlock

**User Story:** As a player, I want to decrypt my collected Caesar cipher encrypted letters to form the secret word and unlock the final vault, so that I can complete the game.

#### Acceptance Criteria

1. WHEN a User has not collected all five encrypted letters, THE Access_Controller SHALL prevent access to the Final_Vault
2. WHEN a User has collected all five encrypted letters, THE Access_Controller SHALL grant access to the Final_Vault
3. WHEN a User accesses the Final_Vault, THE CTF_Game_System SHALL display the collected encrypted letters and a word input interface
4. WHEN a User accesses the Final_Vault, THE CTF_Game_System SHALL provide a hint that Level 2 knowledge is relevant to solving the puzzle
5. WHEN a User submits a word guess, THE Key_Validator SHALL decrypt the collected letters using the campaign Shift_Value
6. WHEN a User submits a word guess, THE Key_Validator SHALL perform case-insensitive comparison between the submitted word and the decrypted Secret_Word
7. WHEN a User submits the correct decrypted Secret_Word, THE Key_Validator SHALL unlock the Final_Vault
8. WHEN an incorrect word is submitted, THE CTF_Game_System SHALL return a failure message without revealing the correct word or Shift_Value
9. WHEN the Final_Vault is unlocked, THE CTF_Game_System SHALL mark the campaign as complete
10. WHEN the Final_Vault is unlocked, THE CTF_Game_System SHALL display a victory message

### Requirement 8: Database Schema

**User Story:** As a system administrator, I want a well-structured database schema, so that user data and game state are reliably stored.

#### Acceptance Criteria

1. THE CTF_Game_System SHALL maintain a USERS table with columns: id, email, oauth_id, oauth_provider, score, created_at
2. THE CTF_Game_System SHALL maintain a LEVELS table with columns: id, level_number, title, question, answer, letter_reward, hint
3. THE CTF_Game_System SHALL maintain a PROGRESS table with columns: id, user_id, level_id, completed_at
4. THE CTF_Game_System SHALL maintain a CAMPAIGNS table with columns: id, name, secret_word, shift_value
5. THE CTF_Game_System SHALL store the Caesar cipher Shift_Value in the CAMPAIGNS table
6. THE CTF_Game_System SHALL store Caesar cipher encrypted letters in the LEVELS.letter_reward column
7. THE CTF_Game_System SHALL enforce foreign key constraints between PROGRESS and USERS tables
8. THE CTF_Game_System SHALL enforce foreign key constraints between PROGRESS and LEVELS tables
9. THE CTF_Game_System SHALL enforce unique constraints on USERS.oauth_id
10. THE CTF_Game_System SHALL enforce unique constraints on PROGRESS(user_id, level_id) combinations

### Requirement 9: API Endpoint Structure

**User Story:** As a frontend developer, I want well-defined API endpoints, so that I can integrate the user interface with backend services.

#### Acceptance Criteria

1. THE CTF_Game_System SHALL provide a POST endpoint for OAuth callback handling
2. THE CTF_Game_System SHALL provide a GET endpoint to retrieve User progress
3. THE CTF_Game_System SHALL provide a GET endpoint to retrieve accessible levels for a User
4. THE CTF_Game_System SHALL provide a GET endpoint to retrieve specific level details
5. THE CTF_Game_System SHALL provide a POST endpoint to submit level answers
6. THE CTF_Game_System SHALL provide a GET endpoint to retrieve collected letters
7. THE CTF_Game_System SHALL provide a POST endpoint for Final_Vault word submission
8. FOR Level 3, THE CTF_Game_System SHALL provide a hidden GET endpoint that returns the letter reward when discovered
9. THE CTF_Game_System SHALL return JSON responses for all API endpoints

### Requirement 10: Input Validation and Security

**User Story:** As a security engineer, I want robust input validation, so that the platform is protected from malicious attacks.

#### Acceptance Criteria

1. WHEN a User submits data, THE CTF_Game_System SHALL validate input length does not exceed 1000 characters
2. WHEN a User submits data, THE CTF_Game_System SHALL sanitize input to prevent SQL injection
3. WHEN a User submits data, THE CTF_Game_System SHALL sanitize input to prevent XSS attacks
4. THE CTF_Game_System SHALL implement rate limiting of 10 submissions per minute per User
5. WHEN rate limit is exceeded, THE CTF_Game_System SHALL return an error message and HTTP 429 status
6. THE CTF_Game_System SHALL validate session tokens on all authenticated endpoints
7. WHEN an invalid session token is provided, THE CTF_Game_System SHALL return HTTP 401 status

### Requirement 11: Frontend User Interface

**User Story:** As a player, I want an intuitive and responsive interface, so that I can focus on solving puzzles.

#### Acceptance Criteria

1. THE CTF_Game_System SHALL provide a login page with OAuth provider buttons
2. THE CTF_Game_System SHALL provide a dashboard displaying available levels and progress
3. THE CTF_Game_System SHALL provide individual level pages with puzzle content and submission forms
4. THE CTF_Game_System SHALL display visual indicators for completed levels
5. THE CTF_Game_System SHALL display collected letters with visual representations
6. THE CTF_Game_System SHALL provide a Final_Vault page with word input interface
7. THE CTF_Game_System SHALL use Bootstrap for responsive layout across desktop and mobile devices
8. THE CTF_Game_System SHALL display loading indicators during API requests

### Requirement 12: Session Management

**User Story:** As a player, I want to remain logged in during my gaming session, so that I don't have to re-authenticate frequently.

#### Acceptance Criteria

1. WHEN a User successfully authenticates, THE CTF_Game_System SHALL create a session valid for 24 hours
2. THE CTF_Game_System SHALL store session data securely using HTTP-only cookies
3. WHEN a session expires, THE CTF_Game_System SHALL redirect the User to the login page
4. THE CTF_Game_System SHALL provide a logout endpoint that invalidates the current session
5. WHEN a User logs out, THE CTF_Game_System SHALL clear session cookies and redirect to login page

### Requirement 13: Error Handling

**User Story:** As a player, I want clear error messages when something goes wrong, so that I understand what happened.

#### Acceptance Criteria

1. WHEN a database error occurs, THE CTF_Game_System SHALL log the error details and return a generic error message to the User
2. WHEN an OAuth authentication fails, THE CTF_Game_System SHALL display an error message and provide a retry option
3. WHEN a network request fails, THE CTF_Game_System SHALL display a user-friendly error message
4. WHEN a User attempts an unauthorized action, THE CTF_Game_System SHALL return an appropriate error message
5. THE CTF_Game_System SHALL log all errors with timestamps and User context for debugging

### Requirement 14: Level 3 Hidden API Endpoint

**User Story:** As a player solving Level 3, I want to discover a hidden API endpoint, so that I can retrieve the letter reward.

#### Acceptance Criteria

1. THE CTF_Game_System SHALL provide a hidden GET endpoint at a non-obvious path
2. WHEN the hidden endpoint is accessed with valid authentication, THE CTF_Game_System SHALL return the Level 3 letter reward
3. THE CTF_Game_System SHALL not list the hidden endpoint in any public API documentation
4. THE CTF_Game_System SHALL provide subtle hints in Level 3 content about the endpoint location
5. WHEN the letter is retrieved, THE Progress_Tracker SHALL mark Level 3 as complete

### Requirement 15: Caesar Cipher Decoder

**User Story:** As a player solving Level 2, I want to decode Caesar cipher text, so that I can obtain the letter reward and learn the skill needed for the final vault.

#### Acceptance Criteria

1. THE CTF_Game_System SHALL encode the Level 2 answer using Caesar cipher with a fixed shift value
2. THE CTF_Game_System SHALL display the encoded text as the puzzle challenge
3. WHEN a User submits the correctly decoded text, THE CTF_Game_System SHALL award the Level 2 encrypted letter reward
4. THE CTF_Game_System SHALL accept the decoded answer regardless of the decoding method used
5. THE CTF_Game_System SHALL use Level 2 to teach Caesar cipher decryption skills applicable to the Final_Vault puzzle

### Requirement 16: Image Metadata Puzzle

**User Story:** As a player solving Level 5, I want to extract hidden metadata from an image, so that I can find the letter reward.

#### Acceptance Criteria

1. THE CTF_Game_System SHALL provide a downloadable image file for Level 5
2. THE CTF_Game_System SHALL embed the Level 5 letter reward in the image EXIF metadata
3. WHEN a User extracts and submits the metadata value, THE CTF_Game_System SHALL award the Level 5 letter reward
4. THE CTF_Game_System SHALL serve the image file via a static file endpoint

### Requirement 17: Logic Puzzle Validation

**User Story:** As a player solving Level 4, I want to solve a logic puzzle with conditional requirements, so that I can earn the letter reward.

#### Acceptance Criteria

1. THE CTF_Game_System SHALL present a logic puzzle with multiple conditional statements
2. THE CTF_Game_System SHALL validate that the submitted answer satisfies all logic conditions
3. WHEN the correct logical answer is submitted, THE CTF_Game_System SHALL award the Level 4 letter reward
4. THE CTF_Game_System SHALL provide the puzzle description that implies the conditional logic

### Requirement 18: Score Tracking

**User Story:** As a player, I want my score to be tracked, so that my achievements are recorded for future leaderboard features.

#### Acceptance Criteria

1. WHEN a User completes a level, THE CTF_Game_System SHALL increment the User's score by 100 points
2. WHEN a User completes the Final_Vault, THE CTF_Game_System SHALL increment the User's score by 500 points
3. THE CTF_Game_System SHALL display the User's current score on the dashboard
4. THE CTF_Game_System SHALL persist score updates to the database

### Requirement 19: MVC Architecture

**User Story:** As a developer, I want the backend to follow MVC architecture, so that the codebase is maintainable and scalable.

#### Acceptance Criteria

1. THE CTF_Game_System SHALL organize backend code into controllers, models, and routes directories
2. THE CTF_Game_System SHALL implement database operations in model files
3. THE CTF_Game_System SHALL implement business logic in controller files
4. THE CTF_Game_System SHALL define API endpoints in route files
5. THE CTF_Game_System SHALL separate concerns between data access, business logic, and routing layers

### Requirement 20: Campaign Extensibility

**User Story:** As a game designer, I want the system architecture to support multiple campaigns, so that I can add new story-driven level sets in the future.

#### Acceptance Criteria

1. THE CTF_Game_System SHALL associate each Level with a campaign identifier in the database schema
2. THE CTF_Game_System SHALL filter levels by campaign when retrieving User progress
3. THE CTF_Game_System SHALL support adding new campaigns without modifying core game logic
4. FOR the MVP, THE CTF_Game_System SHALL implement one default campaign containing 6 levels
