// Load environment variables
require('dotenv').config();

// Import packages
const express = require('express');
const cors = require('cors');
const db = require('./config/db'); // mysql2/promise pool

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const postRoutes = require('./routes/posts');
const categoryRoutes = require('./routes/categories');
const tagRoutes = require('./routes/tags');
const publicRoutes = require('./routes/public');

// Initialize app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/public', publicRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

// DATABASE CONNECTION (mysql2/promise)
async function testDB() {
  try {
    console.log(" Trying to connect to the database...");
    const connection = await db.getConnection();
    console.log(" Database connected successfully");
    connection.release();
  } catch (err) {
    console.error(" Database connection failed:", err.message);
  }
}

testDB();

// START SERVER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
}).on('error', (err) => {
  console.error(' Server error:', err.message);
});

module.exports = app;
