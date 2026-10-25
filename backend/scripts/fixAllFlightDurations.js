require('dotenv').config();
const mongoose = require('mongoose');
const Flight = require('../models/Flight');
const { calculateFlightTiming, searchAirports } = require('../utils/globalAviationData');

async function fixAllFlightDurations() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/airbook';
  console.log('Connecting to database...');
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB successfully.');

  const flights = await Flight.find({});
  console.log(`Found ${flights.length} flights to inspect and update.`);

  let updatedCount = 0;
  const bulkOps = [];

  for (const flight of flights) {
    let origLat = flight.originCoordinates?.lat;
    let origLng = flight.originCoordinates?.lng;
    let destLat = flight.destinationCoordinates?.lat;
    let destLng = flight.destinationCoordinates?.lng;

    // Fallback coordinate lookup if coordinates are 0 or missing
    if (!origLat && !origLng && flight.origin) {
      const match = searchAirports({ q: flight.origin, limit: 1 })[0];
      if (match) {
        origLat = match.latitude;
        origLng = match.longitude;
      }
    }
    if (!destLat && !destLng && flight.destination) {
      const match = searchAirports({ q: flight.destination, limit: 1 })[0];
      if (match) {
        destLat = match.latitude;
        destLng = match.longitude;
      }
    }

    const timing = calculateFlightTiming(
      origLat || 0,
      origLng || 0,
      destLat || 0,
      destLng || 0,
      flight.departureTime
    );

    bulkOps.push({
      updateOne: {
        filter: { _id: flight._id },
        update: {
          $set: {
            flightDuration: timing.flightDuration,
            departureTime: timing.departureTime,
            arrivalTime: timing.arrivalTime,
            ...(origLat && origLng ? { originCoordinates: { lat: origLat, lng: origLng } } : {}),
            ...(destLat && destLng ? { destinationCoordinates: { lat: destLat, lng: destLng } } : {})
          }
        }
      }
    });

    updatedCount++;
    if (bulkOps.length >= 100) {
      await Flight.bulkWrite(bulkOps);
      bulkOps.length = 0;
      process.stdout.write(`Updated ${updatedCount}/${flights.length} flights...\r`);
    }
  }

  if (bulkOps.length > 0) {
    await Flight.bulkWrite(bulkOps);
  }

  console.log(`\nAll ${updatedCount} flights updated with accurate durations and arrival times!`);

  // Sample 5 updated flights for verification
  const sample = await Flight.find({}).limit(5);
  console.log('\n--- Verification Sample (5 Flights) ---');
  sample.forEach(f => {
    console.log(`${f.flightNumber} (${f.airline}): ${f.origin} -> ${f.destination} | Dep: ${f.departureTime} | Arr: ${f.arrivalTime} | Duration: ${f.flightDuration}`);
  });

  await mongoose.disconnect();
  console.log('\nDatabase connection closed. Done!');
  process.exit(0);
}

fixAllFlightDurations().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
});
