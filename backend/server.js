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
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ limit: '15mb', extended: true }));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/airbook';

let dbConnectPromise = null;

async function ensureDbConnected() {
  if (mongoose.connection.readyState === 1) return;

  if (!dbConnectPromise) {
    dbConnectPromise = mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 10000 })
      .then(async () => {
        const existingFlightCount = await Flight.countDocuments();
        if (existingFlightCount === 0) {
          const flights = buildGlobalFlightSeed({
            count: 600,
            startDaysAhead: 1,
            endDaysAhead: 365
          });
          await Flight.insertMany(flights);
        } else {
          const [nationalCount, internationalCount] = await Promise.all([
            Flight.countDocuments({ flightType: 'National' }),
            Flight.countDocuments({ flightType: 'International' })
          ]);

          const missingTypes = [];
          if (nationalCount < 10) missingTypes.push('National');
          if (internationalCount < 10) missingTypes.push('International');

          if (missingTypes.length > 0) {
            const extraFlights = buildGlobalFlightSeed({
              count: 600,
              startDaysAhead: 1,
              endDaysAhead: 365
            })
              .filter((f) => missingTypes.includes(f.flightType))
              .map((f, idx) => ({
                ...f,
                flightNumber: `${f.flightType === 'National' ? 'GN' : 'GI'}${(idx + 1).toString().padStart(4, '0')}`
              }));

            if (extraFlights.length > 0) {
              await Flight.insertMany(extraFlights, { ordered: false });
            }
          }
        }
      })
      .catch((err) => {
        console.log('MongoDB connection error:', err);
        throw err;
      })
      .finally(() => {
        dbConnectPromise = null;
      });
  }

  return dbConnectPromise;
}

ensureDbConnected().catch(() => {});

app.use('/api', async (req, res, next) => {
  if (req.path.startsWith('/chat') || req.path.startsWith('/airports')) return next();
  try {
    await ensureDbConnected();
    next();
  } catch {
    res.status(503).json({ message: 'Database connection unavailable. Please try again shortly.' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/airports', airportRoutes);
app.use('/api/flights', flightRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/chat', chatRoutes);

app.get('/', (req, res) => {
  res.send('AirBook API is running');
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
