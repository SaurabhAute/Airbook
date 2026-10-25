require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const airportRoutes = require('./routes/airports');
const flightRoutes = require('./routes/flights');
const bookingRoutes = require('./routes/bookings');
const ticketRoutes = require('./routes/tickets');
const chatRoutes = require('./routes/chat');
const Flight = require('./models/Flight');
const { buildGlobalFlightSeed } = require('./utils/globalAviationData');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/airbook';

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected to', MONGO_URI);

    // await Flight.deleteMany({});
    // console.log('Seeding worldwide flight coverage...');

    // const flights = buildGlobalFlightSeed({
    //   count: 600,
    //   startDaysAhead: 1,
    //   endDaysAhead: 365
    // });

    // await Flight.insertMany(flights);
    // console.log(`Global flight inventory seeded successfully (${flights.length} flights)`);
  })
  .catch((err) => console.log('MongoDB connection error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/airports', airportRoutes);
app.use('/api/flights', flightRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/chat', chatRoutes);

app.get('/', (req, res) => {
  res.send('AirBook API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
