// الخدمات والحجوزات والتقييم (من ناحية العميل)
const express = require('express');
const { bookings, saveBookings } = require('../store');
const { requireCustomer } = require('../middleware');

const router = express.Router();

const services = [
  { id: 1, name: 'Plumbing', price: 150, desc: 'Leaks, pipes and taps' },
  { id: 2, name: 'Electricity', price: 200, desc: 'Wiring, sockets and lights' },
  { id: 3, name: 'Painting', price: 300, desc: 'Walls, rooms and ceilings' },
  { id: 4, name: 'Carpentry', price: 250, desc: 'Doors, shelves and furniture' }
];

router.get('/services', (req, res) => res.json(services));

router.get('/my-bookings', requireCustomer, (req, res) => {
  res.json(bookings.filter(b => b.userId === req.user.id));
});

router.post('/bookings', requireCustomer, (req, res) => {
  if (req.user.role !== 'customer') {
    return res.status(403).json({ ok: false, error: 'Only customers can book' });
  }
  const { service, date } = req.body;
  if (!service || !date) {
    return res.status(400).json({ ok: false, error: 'Missing fields' });
  }
  const booking = {
    id: Date.now(),
    userId: req.user.id,
    name: req.user.name,
    phone: req.user.phone,
    service,
    date,
    status: 'New'
  };
  bookings.push(booking);
  saveBookings();
  res.json({ ok: true, booking });
});

router.post('/bookings/:id/rate', requireCustomer, (req, res) => {
  const b = bookings.find(x => x.id === Number(req.params.id) && x.userId === req.user.id);
  if (!b || b.status !== 'Done') {
    return res.status(400).json({ ok: false, error: 'You can rate only a finished job' });
  }
  const stars = Number(req.body.stars);
  if (!(stars >= 1 && stars <= 5)) {
    return res.status(400).json({ ok: false, error: 'Stars must be 1 to 5' });
  }
  b.rating = stars;
  b.comment = req.body.comment || '';
  saveBookings();
  res.json({ ok: true });
});

module.exports = router;
