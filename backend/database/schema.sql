-- CTF Story Game Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS ctf_keyhunter;
USE ctf_keyhunter;

-- Users table
CREATE TABLE IF NOT EXISTS USERS (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    score INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_username (username)
);

-- Campaigns table
CREATE TABLE IF NOT EXISTS CAMPAIGNS (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    secret_word VARCHAR(50) NOT NULL,
    shift_value INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Levels table
CREATE TABLE IF NOT EXISTS LEVELS (
    id INT PRIMARY KEY AUTO_INCREMENT,
    campaign_id INT NOT NULL,
    level_number INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    question TEXT NOT NULL,
    answer VARCHAR(255) NOT NULL,
    letter_reward CHAR(1) NOT NULL,
    hint TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (campaign_id) REFERENCES CAMPAIGNS(id),
    UNIQUE KEY unique_campaign_level (campaign_id, level_number)
);

-- Progress table
CREATE TABLE IF NOT EXISTS PROGRESS (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    level_id INT NOT NULL,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES USERS(id) ON DELETE CASCADE,
    FOREIGN KEY (level_id) REFERENCES LEVELS(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_level (user_id, level_id)
);
