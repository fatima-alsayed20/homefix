// الحراس: بيتأكدوا مين اللي بيطلب قبل ما الطلب يوصل للـ route
const crypto = require('crypto');
const { users, userTokens, adminTokens } = require('./store');

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 32).toString('hex');
}

function requireCustomer(req, res, next) {
  const userId = userTokens.get(req.headers['x-user-token']);
  const user = users.find(u => u.id === userId);
  if (!user) return res.status(401).json({ ok: false, error: 'Please login' });
  req.user = user;
  next();
}

function requireTechnician(req, res, next) {
  if (req.user.role !== 'technician') {
    return res.status(403).json({ ok: false, error: 'Technicians only' });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (adminTokens.has(req.headers['x-token'])) return next();
  res.status(401).json({ ok: false, error: 'Unauthorized' });
}

module.exports = { hashPassword, requireCustomer, requireTechnician, requireAdmin };
