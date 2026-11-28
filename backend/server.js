const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8000;

// Security & Parsing Middleware
app.use(cors());
app.use(express.json({ limit: '5mb' })); // Allow profile photo base64 uploads up to 5MB
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Security HTTP Headers
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self' https://cdnjs.cloudflare.com https://fonts.googleapis.com https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com; img-src 'self' data: https:;");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

// Database Setup
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database opening error: ', err.message);
  } else {
    console.log('Connected to secure SQLite database.');
  }
});

// Initialize Users Table with Full Details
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
)`, (err) => {
  if (err) {
    console.error('Error creating users table:', err.message);
  } else {
    console.log('Users table ready.');
  }
});

// --- API ROUTES ---

// Register User
app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullName, age, gender, phone, email, password, profilePhoto } = req.body;

    if (!fullName || !age || !gender || !phone || !email || !password) {
      return res.status(400).json({ error: 'All required fields must be filled.' });
    }

    // Hash password securely with bcrypt
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const query = `INSERT INTO users (fullName, age, gender, phone, email, password, profilePhoto) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    db.run(query, [fullName, age, gender, phone, email, hashedPassword, profilePhoto || ''], function(err) {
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

// Login User
app.post('/api/auth/login', (req, res) => {
  const { identifier, password } = req.body; // identifier can be phone or email

  if (!identifier || !password) {
    return res.status(400).json({ error: 'Identifier (phone/email) and password are required.' });
  }

  const query = `SELECT * FROM users WHERE phone = ? OR email = ?`;
  db.get(query, [identifier, identifier], async (err, user) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!user) {
      return res.status(401).json({ error: 'Invalid phone/email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid phone/email or password.' });
    }

    // Return user details without password
    res.json({
      message: 'Login successful!',
      user: {
        id: user.id,
        fullName: user.fullName,
        age: user.age,
        gender: user.gender,
        phone: user.phone,
        email: user.email,
        profilePhoto: user.profilePhoto
      }
    });
  });
});

// Get User Profile
app.get('/api/user/:phone', (req, res) => {
  const phone = req.params.phone;
  const query = `SELECT id, fullName, age, gender, phone, email, profilePhoto, createdAt FROM users WHERE phone = ?`;
  db.get(query, [phone], (err, user) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }
    res.json({ user });
  });
});

// Serve Frontend Static Files
const frontendPath = path.join(__dirname, '../frontend');
app.use(express.static(frontendPath));

app.listen(PORT, () => {
  console.log(`======================================================`);
  console.log(`🚑 EmergencyConnect • Backend & DB running on port ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`======================================================`);
});
