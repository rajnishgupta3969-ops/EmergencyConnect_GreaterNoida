const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self' https://cdnjs.cloudflare.com https://fonts.googleapis.com https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com; img-src 'self' data: https:;");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error('Database error:', err.message);
  else console.log('Connected to secure SQLite database.');
});

db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  fullName TEXT NOT NULL,
  age INTEGER NOT NULL,
  gender TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  profilePhoto TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullName, age, gender, phone, email, password, profilePhoto } = req.body;
    if (!fullName || !age || !gender || !phone || !email || !password) {
      return res.status(400).json({ error: 'All required fields must be filled.' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    db.run(`INSERT INTO users (fullName, age, gender, phone, email, password, profilePhoto) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [fullName, age, gender, phone, email, hashedPassword, profilePhoto || ''], function(err) {
        if (err) {
          if (err.message.includes('UNIQUE constraint failed')) {
            return res.status(409).json({ error: 'User with this phone number or email already exists.' });
          }
          return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
          message: 'User registered successfully!',
          user: { id: this.lastID, fullName, age, gender, phone, email, profilePhoto: profilePhoto || '' }
        });
      });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { identifier, password } = req.body;
  if (!identifier || !password) {
    return res.status(400).json({ error: 'Identifier and password are required.' });
  }
  db.get(`SELECT * FROM users WHERE phone = ? OR email = ?`, [identifier, identifier], async (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(401).json({ error: 'Invalid credentials.' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials.' });
    res.json({
      message: 'Login successful!',
      user: { id: user.id, fullName: user.fullName, age: user.age, gender: user.gender, phone: user.phone, email: user.email, profilePhoto: user.profilePhoto }
    });
  });
});

app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`EmergencyConnect running on port ${PORT}`);
});
