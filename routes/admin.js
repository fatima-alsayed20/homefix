// لوحة الأدمن: كل الحجوزات، تغيير الحالة، مسح
const express = require('express');
const { bookings, saveBookings } = require('../store');
const { requireAdmin } = require('../middleware');

const router = express.Router();

router.get('/bookings', requireAdmin, (req, res) => res.json(bookings));

router.patch('/bookings/:id', requireAdmin, (req, res) => {
  const b = bookings.find(x => x.id === Number(req.params.id));
  if (!b) return res.status(404).json({ ok: false });
  b.status = req.body.status || b.status;
  saveBookings();
  res.json({ ok: true, booking: b });
});

router.delete('/bookings/:id', requireAdmin, (req, res) => {
  const i = bookings.findIndex(x => x.id === Number(req.params.id));
  if (i !== -1) bookings.splice(i, 1);
  saveBookings();
  res.json({ ok: true });
});

module.exports = router;
