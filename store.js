// التخزين: تحميل وحفظ الداتا (bookings و users)
const fs = require('fs');

const BOOKINGS_FILE = 'bookings.json';
const USERS_FILE = 'users.json';

const bookings = fs.existsSync(BOOKINGS_FILE) ? JSON.parse(fs.readFileSync(BOOKINGS_FILE)) : [];
const users = fs.existsSync(USERS_FILE) ? JSON.parse(fs.readFileSync(USERS_FILE)) : [];

const saveBookings = () => fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
const saveUsers = () => fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

// التوكنز بتتحفظ في الذاكرة بس
const userTokens = new Map();
const adminTokens = new Set();

module.exports = { bookings, users, saveBookings, saveUsers, userTokens, adminTokens };
