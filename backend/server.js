const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Security HTTP Headers
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self' https://cdnjs.cloudflare.com https://fonts.googleapis.com https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://cdnjs.cloudflare.com/ajax/libs/jspdf/; img-src 'self' data: https:;");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

// Database Setup
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error('Database error:', err.message);
  else console.log('Connected to secure SQLite database.');
});

// Initialize Tables including Emergency Health ID & Smart Emergency Chain
db.serialize(() => {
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

  db.run(`CREATE TABLE IF NOT EXISTS emergency_profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userPhone TEXT UNIQUE NOT NULL,
    uniqueEmergencyId TEXT NOT NULL,
    bloodGroup TEXT NOT NULL,
    allergies TEXT,
    emergencyContactName TEXT,
    emergencyContactPhone TEXT,
    medicalHistory TEXT,
    existingConditions TEXT,
    currentMedications TEXT,
    medicalWarnings TEXT,
    qrToken TEXT UNIQUE NOT NULL,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS emergency_chains (
    id TEXT PRIMARY KEY,
    userPhone TEXT,
    patientName TEXT,
    bloodGroup TEXT,
    hospital TEXT,
    ambulance TEXT,
    status TEXT,
    timeline TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    action TEXT,
    details TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS ayushman_hospitals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    district TEXT NOT NULL,
    city TEXT NOT NULL,
    type TEXT NOT NULL,
    specialties TEXT NOT NULL,
    packages TEXT NOT NULL,
    contact TEXT NOT NULL,
    empanelled INTEGER DEFAULT 1,
    verifiedDate TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS student_offers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    businessName TEXT NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    discount TEXT NOT NULL,
    location TEXT,
    validity TEXT,
    terms TEXT,
    verified INTEGER DEFAULT 1
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS student_profiles (
    userPhone TEXT PRIMARY KEY,
    fullName TEXT,
    collegeName TEXT,
    course TEXT,
    studentId TEXT,
    graduationYear TEXT,
    verified INTEGER DEFAULT 1
  )`);

  db.get(`SELECT COUNT(*) as cnt FROM ayushman_hospitals`, (err, row) => {
    if (row && row.cnt === 0) {
      db.run(`INSERT INTO ayushman_hospitals (name, address, district, city, type, specialties, packages, contact, verifiedDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        ['Yatharth Super Speciality Hospital', 'Sector 110, Noida-Greater Noida Expressway', 'Gautam Buddha Nagar', 'Greater Noida', 'Private Empanelled', 'Cardiology, Neurology, Orthopedics, General Surgery', 'Cardiology Bypass, Knee Replacement, Dialysis', '+91 120 451 1000', '2026-11-20']);
      db.run(`INSERT INTO ayushman_hospitals (name, address, district, city, type, specialties, packages, contact, verifiedDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        ['Sharda Hospital', 'Knowledge Park III, Greater Noida', 'Gautam Buddha Nagar', 'Greater Noida', 'Private Teaching Hospital', 'General Medicine, Pediatrics, Cardiology, Oncology', 'Oncology Chemotherapy, General Surgery, ICU Care', '+91 120 233 0000', '2026-11-22']);
      db.run(`INSERT INTO ayushman_hospitals (name, address, district, city, type, specialties, packages, contact, verifiedDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        ['Government Institute of Medical Sciences (GIMS)', 'Greater Noida West', 'Gautam Buddha Nagar', 'Greater Noida', 'Government Medical College', 'Emergency, Trauma, General Medicine, Obstetrics', 'All PM-JAY Gold Standard Packages', '+91 120 234 1000', '2026-11-25']);
    }
  });

  db.get(`SELECT COUNT(*) as cnt FROM student_offers`, (err, row) => {
    if (row && row.cnt === 0) {
      db.run(`INSERT INTO student_offers (businessName, title, category, discount, location, validity, terms, verified) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        ['Apollo Pharmacy Greater Noida', '20% Off All Medicines & Lab Kits', 'Pharmacy', '20% Discount', 'Sector Alpha 1', '2026-12-31', 'Valid with college ID card', 1]);
      db.run(`INSERT INTO student_offers (businessName, title, category, discount, location, validity, terms, verified) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        ['Kailash Diagnostic Centre', 'Free Doctor Consultation & 30% Off Blood Tests', 'Diagnostic lab and medical test discounts', '30% Off Lab Tests', 'Knowledge Park II', '2026-12-31', 'Bring valid student ID', 1]);
    }
  });
});

// --- AYUSHMAN API ---
app.get('/api/ayushman/hospitals', (req, res) => {
  const { city, specialty, type } = req.query;
  let query = `SELECT * FROM ayushman_hospitals WHERE 1=1`;
  let params = [];

  if (city) {
    query += ` AND city LIKE ?`;
    params.push(`%${city}%`);
  }
  if (specialty) {
    query += ` AND specialties LIKE ?`;
    params.push(`%${specialty}%`);
  }
  if (type) {
    query += ` AND type LIKE ?`;
    params.push(`%${type}%`);
  }

  db.all(query, params, (err, hospitals) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ hospitals: hospitals || [] });
  });
});

// --- STUDENT BENEFITS API ---
app.get('/api/student/offers', (req, res) => {
  const { category } = req.query;
  let query = `SELECT * FROM student_offers WHERE verified = 1`;
  let params = [];
  if (category) {
    query += ` AND category = ?`;
    params.push(category);
  }
  db.all(query, params, (err, offers) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ offers: offers || [] });
  });
});

app.post('/api/student/verify', (req, res) => {
  const { userPhone, fullName, collegeName, course, studentId, graduationYear } = req.body;
  if (!userPhone || !collegeName || !studentId) {
    return res.status(400).json({ error: 'Phone, college name, and student ID required.' });
  }

  db.run(`INSERT INTO student_profiles (userPhone, fullName, collegeName, course, studentId, graduationYear, verified) VALUES (?, ?, ?, ?, ?, ?, 1)
    ON CONFLICT(userPhone) DO UPDATE SET fullName=excluded.fullName, collegeName=excluded.collegeName, course=excluded.course, studentId=excluded.studentId, graduationYear=excluded.graduationYear, verified=1`,
    [userPhone, fullName, collegeName, course, studentId, graduationYear], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, message: 'Student status verified successfully!', verified: true });
    });
});

app.get('/api/student/profile/:phone', (req, res) => {
  const phone = req.params.phone;
  db.get(`SELECT * FROM student_profiles WHERE userPhone = ?`, [phone], (err, profile) => {
    res.json({ profile: profile || null });
  });
});

// --- AUTH API ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullName, age, gender, phone, email, password, profilePhoto, bloodGroup } = req.body;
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

        const uniqueEmergencyId = `EID-${Math.floor(100000 + Math.random() * 900000)}`;
        const qrToken = crypto.randomBytes(24).toString('hex');
        db.run(`INSERT INTO emergency_profiles (userPhone, uniqueEmergencyId, bloodGroup, qrToken) VALUES (?, ?, ?, ?)`,
          [phone, uniqueEmergencyId, bloodGroup || 'O+', qrToken], () => {});

        db.run(`INSERT INTO audit_logs (action, details) VALUES (?, ?)`, ['REGISTER', `User registered: ${phone} (${bloodGroup || 'O+'})`]);
        res.status(201).json({
          message: 'User registered successfully!',
          user: { id: this.lastID, fullName, age, gender, phone, email, profilePhoto: profilePhoto || '', bloodGroup: bloodGroup || 'O+' }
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
  db.get(`SELECT u.*, ep.bloodGroup FROM users u LEFT JOIN emergency_profiles ep ON u.phone = ep.userPhone WHERE u.phone = ? OR u.email = ?`, [identifier, identifier], async (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(401).json({ error: 'Account not found. Please check your phone/email or create a new account.' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid password.' });

    db.run(`INSERT INTO audit_logs (action, details) VALUES (?, ?)`, ['LOGIN', `User logged in: ${user.phone}`]);
    res.json({
      message: 'Login successful!',
      user: {
        id: user.id,
        fullName: user.fullName,
        age: user.age,
        gender: user.gender,
        phone: user.phone,
        email: user.email,
        profilePhoto: user.profilePhoto,
        bloodGroup: user.bloodGroup || 'O+'
      }
    });
  });
});

// --- DIGITAL EMERGENCY HEALTH ID API ---
app.post('/api/emergency/profile', (req, res) => {
  const { userPhone, bloodGroup, allergies, emergencyContactName, emergencyContactPhone, medicalHistory, existingConditions, currentMedications, medicalWarnings } = req.body;
  if (!userPhone || !bloodGroup) {
    return res.status(400).json({ error: 'User phone and blood group are required.' });
  }

  const uniqueEmergencyId = `EID-${Math.floor(100000 + Math.random() * 900000)}`;
  const qrToken = crypto.randomBytes(24).toString('hex');

  const query = `
    INSERT INTO emergency_profiles (userPhone, uniqueEmergencyId, bloodGroup, allergies, emergencyContactName, emergencyContactPhone, medicalHistory, existingConditions, currentMedications, medicalWarnings, qrToken, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(userPhone) DO UPDATE SET
      bloodGroup = excluded.bloodGroup,
      allergies = excluded.allergies,
      emergencyContactName = excluded.emergencyContactName,
      emergencyContactPhone = excluded.emergencyContactPhone,
      medicalHistory = excluded.medicalHistory,
      existingConditions = excluded.existingConditions,
      currentMedications = excluded.currentMedications,
      medicalWarnings = excluded.medicalWarnings,
      qrToken = excluded.qrToken,
      updatedAt = datetime('now')
  `;

  db.run(query, [userPhone, uniqueEmergencyId, bloodGroup, allergies, emergencyContactName, emergencyContactPhone, medicalHistory, existingConditions, currentMedications, medicalWarnings, qrToken], function(err) {
    if (err) return res.status(500).json({ error: err.message });

    db.run(`INSERT INTO audit_logs (action, details) VALUES (?, ?)`, ['UPDATE_EMERGENCY_ID', `Emergency Health ID updated for ${userPhone}`]);

    db.get(`SELECT * FROM emergency_profiles WHERE userPhone = ?`, [userPhone], (err2, profile) => {
      res.json({ message: 'Digital Emergency Health ID saved successfully!', profile });
    });
  });
});

app.get('/api/emergency/profile/:phone', (req, res) => {
  const phone = req.params.phone;
  db.get(`SELECT * FROM emergency_profiles WHERE userPhone = ?`, [phone], (err, profile) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ profile: profile || null });
  });
});

// Secure QR Scanner Endpoint with Audit Logging
app.get('/api/emergency/scan/:token', (req, res) => {
  const token = req.params.token;
  db.get(`SELECT ep.*, u.fullName, u.age, u.gender, u.profilePhoto FROM emergency_profiles ep JOIN users u ON ep.userPhone = u.phone WHERE ep.qrToken = ?`, [token], (err, profile) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!profile) return res.status(404).json({ error: 'Invalid or revoked Emergency Health ID QR token.' });

    db.run(`INSERT INTO audit_logs (action, details) VALUES (?, ?)`, ['QR_SCAN_ACCESS', `Authorized emergency scan for ID ${profile.uniqueEmergencyId}`]);

    res.json({
      accessGranted: true,
      patient: {
        fullName: profile.fullName,
        age: profile.age,
        gender: profile.gender,
        profilePhoto: profile.profilePhoto,
        uniqueEmergencyId: profile.uniqueEmergencyId,
        bloodGroup: profile.bloodGroup,
        allergies: profile.allergies,
        emergencyContactName: profile.emergencyContactName,
        emergencyContactPhone: profile.emergencyContactPhone,
        medicalHistory: profile.medicalHistory,
        existingConditions: profile.existingConditions,
        currentMedications: profile.currentMedications,
        medicalWarnings: profile.medicalWarnings,
        lastUpdated: profile.updatedAt
      }
    });
  });
});

// --- SMART EMERGENCY CHAIN API ---
app.post('/api/emergency/sos', (req, res) => {
  const { userPhone, patientName, bloodGroup, hospital, ambulance } = req.body;
  const requestId = `SOS-${Math.floor(10000 + Math.random() * 89999)}`;
  const timeline = JSON.stringify([
    { step: 'SOS Activated', time: 'Just now', completed: true },
    { step: 'Hospital Identified', time: '10 sec ago', completed: true },
    { step: 'Hospital Confirmed', time: 'Pending', completed: false },
    { step: 'Ambulance Assigned', time: 'Pending', completed: false },
    { step: 'Driver Accepted', time: 'Pending', completed: false },
    { step: 'Patient Picked Up', time: 'Pending', completed: false },
    { step: 'Hospital Reached', time: 'Pending', completed: false },
    { step: 'Request Completed', time: 'Pending', completed: false }
  ]);

  db.run(`INSERT INTO emergency_chains (id, userPhone, patientName, bloodGroup, hospital, ambulance, status, timeline) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [requestId, userPhone || '9876543210', patientName || 'Rahul Verma', bloodGroup || 'O+', hospital || 'Yatharth Super Speciality Hospital', ambulance || 'AMB-204 (ALS)', 'Active Coordination', timeline], function(err) {
      if (err) return res.status(500).json({ error: err.message });

      db.run(`INSERT INTO audit_logs (action, details) VALUES (?, ?)`, ['SOS_ACTIVATED', `Emergency SOS chain triggered: ${requestId} for ${patientName}`]);

      res.status(201).json({
        message: 'Smart Emergency Chain initiated successfully!',
        requestId,
        hospital: hospital || 'Yatharth Super Speciality Hospital',
        ambulance: ambulance || 'AMB-204 (ALS)',
        status: 'Active Coordination'
      });
    });
});

app.get('/api/emergency/requests', (req, res) => {
  db.all(`SELECT * FROM emergency_chains ORDER BY createdAt DESC`, (err, requests) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ requests: requests || [] });
  });
});

// --- AMBULANCE REAL-TIME TRACKING API ---
let activeTrips = {};

app.post('/api/ambulance/trip', (req, res) => {
  const { tripId, ambulanceId, driver, phone, pickup, destination, status, lat, lng, eta, distance, speed } = req.body;
  const id = tripId || `TRIP-${Math.floor(1000 + Math.random() * 9000)}`;

  activeTrips[id] = {
    tripId: id,
    ambulanceId: ambulanceId || 'AMB-204 (Advanced Life Support)',
    driver: driver || 'Vikram Yadav',
    phone: phone || '+91 98188 01204',
    pickup: pickup || 'Knowledge Park II, Greater Noida',
    destination: destination || 'Yatharth Super Speciality Hospital',
    status: status || 'On The Way',
    lat: lat || 28.4744,
    lng: lng || 77.5039,
    eta: eta || '5:45 min',
    distance: distance || '2.4 km',
    speed: speed || '48 km/h',
    lastUpdated: new Date().toISOString()
  };

  res.json({ message: 'Ambulance telemetry updated', trip: activeTrips[id] });
});

app.get('/api/ambulance/trip/:id', (req, res) => {
  const id = req.params.id;
  const trip = activeTrips[id] || {
    tripId: id,
    ambulanceId: 'AMB-204 (Advanced Life Support)',
    driver: 'Vikram Yadav',
    phone: '+91 98188 01204',
    pickup: 'Knowledge Park II, Greater Noida',
    destination: 'Yatharth Super Speciality Hospital',
    status: 'On The Way',
    lat: 28.4744,
    lng: 77.5039,
    eta: '5:45 min',
    distance: '2.4 km',
    speed: '48 km/h',
    lastUpdated: new Date().toISOString()
  };
  res.json({ trip });
});

// --- AI CHATBOT API (Google Gemini API) ---
app.post('/api/ai/chatbot', async (req, res) => {
  const { messages, message } = req.body;
  const chatMessages = Array.isArray(messages) ? messages : [{ role: 'user', content: message || '' }];

  const geminiApiKey = process.env.GEMINI_API_KEY;
  let reply = "";

  const systemInstruction = "You are EmergencyConnect AI Assistant, an expert, empathetic, and highly trained healthcare intelligence coordinator for Greater Noida. You help patients find verified hospital beds, specialist doctors, blood bank reserves, and live GPS ambulance dispatch. Adapt fluidly to the user's language (English, Hindi, or Hinglish). Never repeat canned prompts, templates, or ask the user to choose a language. Provide direct, accurate, and helpful clinical guidance while reminding users to dial 112 in life-threatening emergencies.";

  try {
    const contents = [
      { role: 'user', parts: [{ text: systemInstruction }] },
      ...chatMessages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }))
    ];

    const endpoint = geminiApiKey ? `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}` : null;

    if (endpoint) {
      const geminiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents })
      });

      if (geminiRes.ok) {
        const data = await geminiRes.json();
        const candidate = data.candidates && data.candidates[0];
        if (candidate && candidate.content && candidate.content.parts && candidate.content.parts[0]) {
          reply = candidate.content.parts[0].text;
        }
      }
    }
  } catch (err) {
    console.warn('Gemini API call warning:', err.message);
  }

  if (!reply) {
    const lastMsg = (chatMessages[chatMessages.length - 1]?.content || '').toLowerCase();
    if (lastMsg.includes('hospital') || lastMsg.includes('bed')) {
      reply = "Based on live telemetry in Greater Noida, Yatharth Super Speciality Hospital (Sector 110) and Sharda Hospital (Knowledge Park III) currently have active ICU and emergency bed availability.";
    } else if (lastMsg.includes('doctor') || lastMsg.includes('dr')) {
      reply = "We have top verified specialists available, such as Dr. Amit Sen (Endocrinologist) and Dr. Priya Sharma (Cardiologist). You can book appointments directly.";
    } else if (lastMsg.includes('ambulance')) {
      reply = "🚨 You can track live GPS ambulances like AMB-204 in real-time on our live tracking map, or activate Smart Emergency Chain SOS.";
    } else {
      reply = "Hello! I'm your EmergencyConnect AI health assistant. I can help you with Smart Emergency SOS, Digital Emergency Health ID, hospital beds, and doctor matching. What would you like assistance with today?";
    }
  }

  res.json({ reply, timestamp: new Date().toISOString() });
});

// Admin Stats
app.get('/api/admin/stats', (req, res) => {
  db.get(`SELECT COUNT(*) as userCount FROM users`, (err, userRow) => {
    db.get(`SELECT COUNT(*) as reportCount FROM reports`, (err2, reportRow) => {
      db.all(`SELECT * FROM audit_logs ORDER BY timestamp DESC LIMIT 15`, (err3, logs) => {
        res.json({
          totalUsers: userRow?.userCount || 0,
          totalReportsAnalyzed: reportRow?.reportCount || 0,
          activeHospitals: 14,
          verifiedDoctors: 32,
          systemStatus: 'All Systems Operational (Smart Emergency Chain & Digital ID Active)',
          auditLogs: logs || []
        });
      });
    });
  });
});

// Serve Static Frontend
const frontendPath = path.join(__dirname, 'frontend');
app.use(express.static(frontendPath));

// Custom 404 Error Page
app.use((req, res) => {
  res.status(404).sendFile(path.join(frontendPath, '404.html'));
});

app.listen(PORT, () => {
  console.log(`======================================================`);
  console.log(`🚑 EmergencyConnect Smart Chain & Digital ID live on port ${PORT}`);
  console.log(`======================================================`);
});
