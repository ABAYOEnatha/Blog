const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'dse_blog',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
}).on('error', (err) => {
  console.error('Database pool error:', err.message);
});

module.exports = pool;
