const express = require('express');
const Flight = require('../models/Flight');
const { searchAirports, pickAirportByQuery, getRandomAirport, calculateFlightTiming } = require('../utils/globalAviationData');

const router = express.Router();

// @route   GET /api/flights
// @desc    Get flights, optionally filtered by search params, with global country search fallback
router.get('/', async (req, res) => {
  try {
    const { origin, destination, date, travellers, flightClass } = req.query;
    let query = {};
    
    if (origin) {
      const origRegex = new RegExp(origin, 'i');
      query.$and = query.$and || [];
      query.$and.push({
        $or: [
          { origin: origRegex },
          { originCity: origRegex },
          { originAirport: origRegex }
        ]
      });
    }
    if (destination) {
      const destRegex = new RegExp(destination, 'i');
      query.$and = query.$and || [];
      query.$and.push({
        $or: [
          { destination: destRegex },
          { destinationCity: destRegex },
          { destinationAirport: destRegex }
        ]
      });
    }
    if (date) {
      const searchDate = new Date(date);
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);
      
      query.date = {
        $gte: searchDate,
        $lt: nextDay
      };
    }
    if (flightClass) query.flightClass = flightClass;
    if (travellers) query.seatsAvailable = { $gte: Number(travellers) };
    if (req.query.flightType) query.flightType = req.query.flightType;

    let flights = await Flight.find(query);

    // Fallback: generate a flight from global airport data when no DB match is found
    if (flights.length === 0 && (origin || destination)) {
      const originMatch = (origin && searchAirports({ q: origin, limit: 1 })[0]) || pickAirportByQuery(origin) || getRandomAirport();
      const destMatch = (destination && searchAirports({ q: destination, limit: 1 })[0]) || pickAirportByQuery(destination) || getRandomAirport();

      if (originMatch && destMatch && originMatch.code !== destMatch.code) {
        const isNational = originMatch.country === destMatch.country;
        const flightNum = `${originMatch.code.slice(0, 2)}${Math.floor(100 + Math.random() * 900)}`;
        const departureDate = date ? new Date(date) : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        const timing = calculateFlightTiming(
          originMatch.latitude,
          originMatch.longitude,
          destMatch.latitude,
          destMatch.longitude,
          '09:30'
        );

        const newGeneratedFlight = new Flight({
          flightNumber: flightNum,
          airline: 'Global Air Network',
          origin: originMatch.code,
          originCity: originMatch.city,
          originAirport: `${originMatch.name} (${originMatch.code})`,
          originCoordinates: { lat: originMatch.latitude, lng: originMatch.longitude },
          destination: destMatch.code,
          destinationCity: destMatch.city,
          destinationAirport: `${destMatch.name} (${destMatch.code})`,
          destinationCoordinates: { lat: destMatch.latitude, lng: destMatch.longitude },
          date: departureDate,
          departureTime: timing.departureTime,
          arrivalTime: timing.arrivalTime,
          flightDuration: timing.flightDuration,
          totalCapacity: isNational ? 180 : 320,
          seatsAvailable: Math.floor(80 + Math.random() * 80),
          aircraftType: isNational ? 'Airbus A320neo' : 'Boeing 787 Dreamliner',
          terminalGate: 'Terminal 1, Gate 12',
          price: isNational ? 190 : 780,
          flightClass: flightClass || 'Economy',
          flightType: isNational ? 'National' : 'International'
        });

        await newGeneratedFlight.save();
        flights = [newGeneratedFlight];
      }
    }

    const flightsList = flights.map(f => f.toObject ? f.toObject() : f);
    res.json(flightsList);
  } catch (error) {
    console.error('Error fetching flights:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   GET /api/flights/:id
// @desc    Get flight by ID
router.get('/:id', async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    
    if (flight) {
      res.json(flight);
    } else {
      res.status(404).json({ message: 'Flight not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
