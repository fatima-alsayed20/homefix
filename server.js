// نقطة البداية: بس بيجمّع الأجزاء ويشغّل السيرفر
const express = require('express');
const { PORT } = require('./config');

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.use('/api', require('./routes/auth'));
app.use('/api', require('./routes/bookings'));
app.use('/api', require('./routes/chat'));
app.use('/api', require('./routes/admin'));
app.use('/api/tech', require('./routes/tech'));

app.listen(PORT, () => console.log('HomeFix running on http://localhost:' + PORT));
