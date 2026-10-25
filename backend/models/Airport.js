const mongoose = require('mongoose');

const AirportSchema = new mongoose.Schema({
  code: { type: String, required: true, uppercase: true, index: true },
  icao: { type: String, default: '', uppercase: true },
  name: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, default: '' },
  country: { type: String, required: true },
  countryCode: { type: String, default: '' },
  region: { type: String, default: '' },
  continent: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  timezone: { type: String, default: '' },
  domestic: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Airport', AirportSchema);
