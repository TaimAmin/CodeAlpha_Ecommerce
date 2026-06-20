const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');

const router = express.Router();

// ===== REGISTER =====
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Saari fields zaroori hain' });
  }

  // Check karo email already exist to nahi karti
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existing) {
    return res.status(400).json({ error: 'Ye email already registered hai' });
  }

  // Password ko hash (encrypt) karo
  const hashedPassword = await bcrypt.hash(password, 10);

  const insert = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
  const result = insert.run(name, email, hashedPassword);

  // Register hote hi login bhi kar do (session bana do)
  req.session.userId = result.lastInsertRowid;

  res.json({ message: 'Account ban gaya!', user: { id: result.lastInsertRowid, name, email } });
});

// ===== LOGIN =====
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user) {
    return res.status(400).json({ error: 'Email ya password ghalat hai' });
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    return res.status(400).json({ error: 'Email ya password ghalat hai' });
  }

  // Session mein userId save karo - ab ye "logged in" maana jayega
  req.session.userId = user.id;

  res.json({ message: 'Login ho gaya!', user: { id: user.id, name: user.name, email: user.email } });
});

// ===== LOGOUT =====
router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ message: 'Logout ho gaya' });
  });
});

// ===== Check current logged-in user (page load par check karne ke liye) =====
router.get('/me', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Login nahi hai' });
  }
  const user = db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(req.session.userId);
  res.json({ user });
});

module.exports = router;