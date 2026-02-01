// ...existing code...
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Optional: attempt to load a database connection if a mysql-based connection is used.
// If your project uses Sequelize (server/server.js), this block is optional—kept for backward compatibility.
let db;
try {
  const mysql = require('mysql2');
  db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
  });

  db.connect((err) => {
    if (err) {
      console.error('Database connection failed (mysql2):', err);
    } else {
      console.log('Connected to database (mysql2)');
    }
  });
} catch (err) {
  // mysql2 not available or not used; ignore
  console.warn('mysql2 not configured/installed or not used in this environment.');
}

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ message: 'Quiz API is running' });
});

// Helper to safely require routes (supports multiple naming variants)
const tryRequireRoute = (pathVariants = []) => {
  for (const p of pathVariants) {
    try {
      // require will throw if file doesn't exist or throws on load
      const r = require(p);
      if (r) return r;
    } catch (e) {
      // continue to the next variant
    }
  }
  return null;
};

// Register routes — try a few common filenames to avoid breaking on different naming conventions.
const authRoute = tryRequireRoute([
  './routes/authRoutes',
  './routes/auth',
  './routes/auth-route',
  './routes/AuthRoutes'
]);
if (authRoute) app.use('/api/auth', authRoute);

const quizRoute = tryRequireRoute([
  './routes/quizRoutes',
  './routes/quiz',
  './routes/quiz-route',
  './routes/QuizRoutes'
]);
if (quizRoute) app.use('/api/quiz', quizRoute);

const resultRoute = tryRequireRoute([
  './routes/resultRoutes',
  './routes/result',
  './routes/results',
  './routes/result-route'
]);
if (resultRoute) app.use('/api/result', resultRoute);

// Not-found handler
app.use((req, res, next) => {
  res.status(404).json({ message: 'Not found' });
});

// Basic error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = { app, db };
// ...existing code...// ...existing code...
module.exports = require('./server');
// ...existing code...// ...existing code...
module.exports = require('./server');
// ...existing code...