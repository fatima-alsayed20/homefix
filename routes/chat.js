// الشات بين العميل والفني
const express = require('express');
const { bookings, saveBookings } = require('../store');
const { requireCustomer } = require('../middleware');

const router = express.Router();

// يدور على حجز المستخدم ده طرف فيه (عميل أو فني)
function findChatBooking(req) {
  const id = Number(req.params.id);
  return bookings.find(x => x.id === id && x.technicianId && (x.userId === req.user.id || x.technicianId === req.user.id));
}

router.get('/bookings/:id/messages', requireCustomer, (req, res) => {
  const b = findChatBooking(req);
  if (!b) return res.status(404).json({ ok: false, error: 'Chat not available' });
  res.json({ ok: true, me: req.user.id, service: b.service, messages: b.messages || [] });
});

router.post('/bookings/:id/messages', requireCustomer, (req, res) => {
  const b = findChatBooking(req);
  if (!b) return res.status(404).json({ ok: false, error: 'Chat not available' });
  const text = (req.body.text || '').trim();
  if (!text) return res.status(400).json({ ok: false, error: 'Empty message' });
  if (!b.messages) b.messages = [];
  b.messages.push({ fromId: req.user.id, fromName: req.user.name, text: text.slice(0, 500), at: new Date().toISOString() });
  saveBookings();
  res.json({ ok: true });
});

module.exports = router;
