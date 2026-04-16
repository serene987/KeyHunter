# Backend Setup Instructions

## Prerequisites
1. **MySQL Server** must be installed and running
2. **Node.js** (v14 or higher)

## Step 1: Install MySQL (if not installed)
Download and install MySQL from: https://dev.mysql.com/downloads/mysql/

## Step 2: Start MySQL Server
Make sure MySQL is running on port 3306

### Windows:
- Open Services (Win + R, type `services.msc`)
- Find "MySQL" service and start it
- Or use MySQL Workbench

### Check if MySQL is running:
```bash
mysql -u root -p
```

## Step 3: Create Database
Run this command in MySQL:
```sql
CREATE DATABASE IF NOT EXISTS ctf_keyhunter;
```

Or use the setup script:
```bash
mysql -u root -p < database/setup.sql
```

## Step 4: Create Tables
```bash
mysql -u root -p ctf_keyhunter < database/schema.sql
```

## Step 5: Configure Environment
Update `backend/.env` with your MySQL password:
```
DB_PASSWORD=your_mysql_password
```

## Step 6: Install Dependencies
```bash
npm install
```

## Step 7: Start Server
```bash
npm run dev
```

## Troubleshooting

### Error: "Unknown database 'ctf_keyhunter'"
- Run: `mysql -u root -p < database/setup.sql`

### Error: "ECONNREFUSED ::1:3306"
- MySQL server is not running
- Start MySQL service

### Error: "Access denied for user 'root'"
- Update DB_PASSWORD in .env file
- Check MySQL credentials

## Success!
You should see:
```
✅ Database connection successful
🚀 Server running on http://localhost:5000
```
