require('dotenv').config();
console.log('✅ Environment variables loaded');
console.log('📊 Database Config:', {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

const app = require('./src/app');
console.log('✅ Express app loaded');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('\n🎮 ============================================');
  console.log('   KEYHUNTER CTF GAME - BACKEND SERVER');
  console.log('============================================');
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔐 Google OAuth Client ID: ${process.env.GOOGLE_CLIENT_ID ? '✅ Configured' : '❌ Missing'}`);
  console.log(`🔑 Google OAuth Secret: ${process.env.GOOGLE_CLIENT_SECRET ? '✅ Configured' : '❌ Missing'}`);
  console.log(`🔒 JWT Secret: ${process.env.JWT_SECRET ? '✅ Configured' : '❌ Missing'}`);
  console.log(`🗄️  Database: ${process.env.DB_NAME || 'Not configured'}`);
  console.log('============================================\n');
});
