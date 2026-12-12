const express = require('express');
const { Pool } = require('pg');
const app = express();

// Allow frontend to talk to backend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST');
  next();
});
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Create table if it doesn't exist
pool.query(`
  CREATE TABLE IF NOT EXISTS waitlist (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
  );
`).then(() => console.log('Waitlist table ready'))
  .catch(err => console.error('Table creation error:', err));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Save a new signup
app.post('/join', async (req, res) => {
  console.log('New signup:', req.body);
  try {
    const { name, email } = req.body;
    await pool.query(
      'INSERT INTO waitlist (name, email) VALUES ($1, $2)',
      [name, email]
    );
    res.json({ message: 'Saved! Welcome ' + name });
  } catch (err) {
    console.error('DB insert error:', err);
    res.status(500).json({ message: 'Failed to save, try again' });
  }
});

app.listen(5000, () => console.log('Backend on 5000'));
