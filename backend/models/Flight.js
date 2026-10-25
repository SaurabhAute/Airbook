const mongoose = require('mongoose');

const FlightSchema = new mongoose.Schema({
  flightNumber: { type: String, required: true, unique: true },
  airline: { type: String, required: true },
  origin: { type: String, required: true }, // e.g. JFK
  originCity: { type: String, required: true }, // e.g. New York
  originAirport: { type: String, required: true }, // e.g. John F. Kennedy International Airport (JFK)
  originCoordinates: {
    lat: { type: Number, required: true, default: 40.6413 },
    lng: { type: Number, required: true, default: -73.7781 }
  },
  destination: { type: String, required: true }, // e.g. LAX
  destinationCity: { type: String, required: true }, // e.g. Los Angeles
  destinationAirport: { type: String, required: true }, // e.g. Los Angeles International Airport (LAX)
  destinationCoordinates: {
    lat: { type: Number, required: true, default: 33.9416 },
    lng: { type: Number, required: true, default: -118.4085 }
  },
  date: { type: Date, required: true },
  departureTime: { type: String, required: true }, // e.g. 08:00 AM
  arrivalTime: { type: String, required: true }, // e.g. 11:15 AM
  flightDuration: { type: String, default: '3h 15m' },
  totalCapacity: { type: Number, default: 180 },
  seatsAvailable: { type: Number, required: true, default: 120 },
  aircraftType: { type: String, default: 'Boeing 737 MAX 8' },
  terminalGate: { type: String, default: 'Terminal 2, Gate 14B' },
  price: { type: Number, required: true },
  flightClass: { type: String, enum: ['Economy', 'Business', 'First Class'], default: 'Economy' },
  flightType: { type: String, enum: ['National', 'International'], default: 'National' }
}, { timestamps: true });

module.exports = mongoose.model('Flight', FlightSchema);
