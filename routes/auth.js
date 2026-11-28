// تسجيل الدخول والتسجيل (عميل / فني / أدمن)
const express = require('express');
const crypto = require('crypto');
const { users, saveUsers, userTokens, adminTokens } = require('../store');
const { hashPassword, requireCustomer } = require('../middleware');
const { ADMIN_PASSWORD } = require('../config');

const router = express.Router();

router.post('/login', (req, res) => {
  if (req.body.password !== ADMIN_PASSWORD) {
    return res.status(401).json({ ok: false });
  }
  const token = crypto.randomBytes(16).toString('hex');
  adminTokens.add(token);
  res.json({ ok: true, token });
});

router.post('/register', (req, res) => {
  const { name, email, phone, password, role, specialty } = req.body;
  if (role === 'technician' && !specialty) {
    return res.status(400).json({ ok: false, error: 'Choose your specialty' });
  }
  if (!name || !email || !phone || !password || password.length < 6) {
    return res.status(400).json({ ok: false, error: 'Fill all fields (password min 6 chars)' });
  }
  if (users.find(u => u.email === email.toLowerCase())) {
    return res.status(400).json({ ok: false, error: 'Email already registered' });
  }
  const salt = crypto.randomBytes(8).toString('hex');
  const user = {
    id: Date.now(),
    role: role === 'technician' ? 'technician' : 'customer',
    specialty: role === 'technician' ? specialty : null,
    name, email: email.toLowerCase(), phone, salt, hash: hashPassword(password, salt) };
  users.push(user);
  saveUsers();
  const token = crypto.randomBytes(16).toString('hex');
  userTokens.set(token, user.id);
  res.json({ ok: true, token, name: user.name, role: user.role });
});

router.post('/customer/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === (email || '').toLowerCase());
  if (!user || user.hash !== hashPassword(password || '', user.salt)) {
    return res.status(401).json({ ok: false, error: 'Wrong email or password' });
  }
  const token = crypto.randomBytes(16).toString('hex');
  userTokens.set(token, user.id);
  res.json({ ok: true, token, name: user.name, role: user.role });
});

router.get('/me', requireCustomer, (req, res) => {
  res.json({ name: req.user.name, email: req.user.email, phone: req.user.phone, role: req.user.role, specialty: req.user.specialty });
});

module.exports = router;
