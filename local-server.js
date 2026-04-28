const express = require('express');
const app = express();

app.use(express.json());

// ===== ROOMS =====
const getRooms = require('./functions/rooms/getRooms');
const createRoom = require('./functions/rooms/createRoom');

app.get('/rooms', async (req, res) => {
  const result = await getRooms.handler();
  res.status(result.statusCode).json(JSON.parse(result.body));
});

app.post('/rooms', async (req, res) => {
  const result = await createRoom.handler({
    body: JSON.stringify(req.body)
  });
  res.status(result.statusCode).json(JSON.parse(result.body));
});

// ===== PROFILES =====
const getProfiles = require('./functions/profiles/getProfiles');

app.get('/profiles', async (req, res) => {
  const result = await getProfiles.handler();
  res.status(result.statusCode).json(JSON.parse(result.body));
});

// ===== BOOKINGS =====
const getBookings = require('./functions/booking/getBookings');

app.get('/bookings', async (req, res) => {
  const result = await getBookings.handler();
  res.status(result.statusCode).json(JSON.parse(result.body));
});

// ===== PAYMENTS =====
const getAllPayments = require('./functions/payments/getAllPayments');

app.get('/payments', async (req, res) => {
  const result = await getAllPayments.handler();
  res.status(result.statusCode).json(JSON.parse(result.body));
});

// ===== GUESTS =====
const getAllGuests = require('./functions/guests/getAllGuests');

app.get('/guests', async (req, res) => {
  const result = await getAllGuests.handler();
  res.status(result.statusCode).json(JSON.parse(result.body));
});

// ===== START SERVER =====
app.listen(3000, () => {
  console.log('🔥 Local API running at http://localhost:3000');
});