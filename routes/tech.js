// شغل الفني: الشغل المتاح، يقبل، يخلّص
const express = require('express');
const { bookings, saveBookings } = require('../store');
const { requireCustomer, requireTechnician } = require('../middleware');

const router = express.Router();

router.get('/available', requireCustomer, requireTechnician, (req, res) => {
  res.json(bookings.filter(b => b.status === 'New' && b.service === req.user.specialty));
});

router.get('/jobs', requireCustomer, requireTechnician, (req, res) => {
  res.json(bookings.filter(b => b.technicianId === req.user.id));
});

router.post('/accept/:id', requireCustomer, requireTechnician, (req, res) => {
  const b = bookings.find(x => x.id === Number(req.params.id));
  if (!b || b.status !== 'New') {
    return res.status(400).json({ ok: false, error: 'Job not available' });
  }
  b.status = 'Accepted';
  b.technicianId = req.user.id;
  b.technicianName = req.user.name;
  b.technicianPhone = req.user.phone;
  saveBookings();
  res.json({ ok: true });
});

router.post('/done/:id', requireCustomer, requireTechnician, (req, res) => {
  const b = bookings.find(x => x.id === Number(req.params.id) && x.technicianId === req.user.id);
  if (!b) return res.status(404).json({ ok: false });
  b.status = 'Done';
  saveBookings();
  res.json({ ok: true });
});

module.exports = router;
