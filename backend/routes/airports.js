const express = require('express');
const { searchAirports, getAirportsByContinent } = require('../utils/globalAviationData');

const router = express.Router();

router.get('/search', (req, res) => {
  try {
    const { q, continent, country, state, city, code, icao, limit } = req.query;
    const results = searchAirports({
      q,
      continent,
      country,
      state,
      city,
      code,
      icao,
      limit: Number(limit) || 25
    });

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Airport search failed', error: error.message });
  }
});

router.get('/continents', (req, res) => {
  const continents = ['North America', 'South America', 'Europe', 'Asia', 'Africa', 'Oceania'];
  res.json(continents);
});

router.get('/by-continent/:continent', (req, res) => {
  const { continent } = req.params;
  const results = getAirportsByContinent(continent);
  res.json(results);
});

module.exports = router;
