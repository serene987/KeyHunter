# CTF Story Game - Backend

Backend API for the CTF Story Game built with Node.js, Express, TypeScript, and MySQL.

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: Passport.js (OAuth - Google & GitHub)
- **Testing**: Jest + fast-check (property-based testing)
- **Architecture**: MVC Pattern

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required variables:
- Database credentials (MySQL)
- OAuth credentials (Google & GitHub)
- Session secret
- Frontend URL for CORS

### 3. Set Up MySQL Database

Create a MySQL database:

```sql
CREATE DATABASE ctf_story_game;
```

Run the schema creation script (will be created in Task 1).

### 4. Run Development Server

```bash
npm run dev
```

Server will start on `http://localhost:5000`

### 5. Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Project Structure

```
backend/
├── src/
│   ├── controllers/     # Business logic
│   ├── models/          # Database operations
│   ├── routes/          # API endpoints
│   ├── services/        # Utility functions (Caesar cipher, OAuth)
│   ├── middleware/      # Auth, validation, rate limiting
│   ├── config/          # Database & Passport configuration
│   ├── types/           # TypeScript type definitions
│   └── app.ts           # Express app entry point
├── dist/                # Compiled JavaScript (generated)
├── .env                 # Environment variables (not in git)
├── .env.example         # Environment template
├── package.json
├── tsconfig.json
├── jest.config.js
└── nodemon.json
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run compiled production build
- `npm test` - Run test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate coverage report

## API Endpoints

### Authentication
- `POST /auth/google` - Initiate Google OAuth
- `GET /auth/google/callback` - Google OAuth callback
- `POST /auth/github` - Initiate GitHub OAuth
- `GET /auth/github/callback` - GitHub OAuth callback
- `POST /auth/logout` - Logout user

### User
- `GET /api/user/progress` - Get user progress
- `GET /api/user/letters` - Get collected letters
- `GET /api/user/score` - Get user score

### Levels
- `GET /api/levels` - Get accessible levels
- `GET /api/levels/:id` - Get level details
- `POST /api/levels/:id/submit` - Submit answer
- `GET /api/secret-endpoint` - Hidden endpoint (Level 3)

### Vault
- `POST /api/vault/submit` - Submit final word

## Development Notes

- All code is written in TypeScript
- Follow MVC architecture pattern
- Use parameterized queries for database operations
- Implement property-based tests for core logic
- Maintain 80%+ code coverage
