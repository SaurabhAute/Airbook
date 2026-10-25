const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../utils/globalAviationData.js');
let content = fs.readFileSync(filePath, 'utf8');

const targetFunction = `function buildGlobalFlightSeed({ count = 180, startDaysAhead = 7, endDaysAhead = 180 } = {}) {`;

const newCode = `function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function calculateFlightTiming(lat1, lon1, lat2, lon2, customDepTime) {
  const oLat = typeof lat1 === 'number' ? lat1 : 0;
  const oLng = typeof lon1 === 'number' ? lon1 : 0;
  const dLat = typeof lat2 === 'number' ? lat2 : 0;
  const dLng = typeof lon2 === 'number' ? lon2 : 0;

  const distanceKm = calculateDistanceKm(oLat, oLng, dLat, dLng);

  // Commercial jet cruise speed ~820 km/h + ~35 mins (0.55h) for taxi, climb, descent, landing
  const flightHoursDecimal = Math.max(0.75, (distanceKm / 820) + 0.55);
  const totalMinutes = Math.round(flightHoursDecimal * 60 / 5) * 5; // rounded to nearest 5 mins
  const durationHours = Math.floor(totalMinutes / 60);
  const durationMins = totalMinutes % 60;
  const flightDuration = \`\${durationHours}h \${durationMins}m\`;

  let depHour, depMin;
  if (customDepTime && typeof customDepTime === 'string' && customDepTime.includes(':')) {
    const clean = customDepTime.trim();
    const parts = clean.replace(/[^\\d:]/g, '').split(':');
    depHour = parseInt(parts[0], 10) || 8;
    depMin = parseInt(parts[1], 10) || 0;
    if (/PM/i.test(clean) && depHour < 12) depHour += 12;
    if (/AM/i.test(clean) && depHour === 12) depHour = 0;
  } else {
    depHour = randomInt(5, 21);
    depMin = [0, 15, 30, 45][randomInt(0, 3)];
  }

  const depTotalMinutes = depHour * 60 + depMin;
  const arrTotalMinutes = depTotalMinutes + totalMinutes;
  const arrHour = Math.floor(arrTotalMinutes / 60) % 24;
  const arrMin = arrTotalMinutes % 60;

  const departureTime = \`\${String(depHour).padStart(2, '0')}:\${String(depMin).padStart(2, '0')}\`;
  const arrivalTime = \`\${String(arrHour).padStart(2, '0')}:\${String(arrMin).padStart(2, '0')}\`;

  return {
    distanceKm: Math.round(distanceKm),
    totalMinutes,
    durationHours,
    durationMins,
    flightDuration,
    departureTime,
    arrivalTime
  };
}

function buildGlobalFlightSeed({ count = 180, startDaysAhead = 7, endDaysAhead = 180 } = {}) {
  const flights = [];
  const routePool = [];

  for (let i = 0; i < globalAirports.length; i += 1) {
    for (let j = 0; j < globalAirports.length; j += 1) {
      if (i !== j) {
        routePool.push([globalAirports[i], globalAirports[j]]);
      }
    }
  }

  const shuffledRoutes = routePool.sort(() => Math.random() - 0.5).slice(0, Math.max(count, 50));

  shuffledRoutes.forEach(([origin, destination], index) => {
    const airline = globalAirlines[index % globalAirlines.length];
    const flightClass = ['Economy', 'Business', 'First Class'][index % 3];
    const departureDate = new Date();
    departureDate.setDate(departureDate.getDate() + randomInt(startDaysAhead, endDaysAhead));
    departureDate.setHours(randomInt(6, 21), randomInt(0, 59), 0, 0);

    const originCity = origin.city;
    const destinationCity = destination.city;

    const timing = calculateFlightTiming(
      origin.latitude,
      origin.longitude,
      destination.latitude,
      destination.longitude
    );

    flights.push({
      flightNumber: \`GB\${(index + 1).toString().padStart(4, '0')}\`,
      airline,
      origin: origin.code,
      originCity,
      originAirport: \`\${origin.name} (\${origin.code})\`,
      originCoordinates: { lat: origin.latitude, lng: origin.longitude },
      destination: destination.code,
      destinationCity,
      destinationAirport: \`\${destination.name} (\${destination.code})\`,
      destinationCoordinates: { lat: destination.latitude, lng: destination.longitude },
      date: departureDate,
      departureTime: timing.departureTime,
      arrivalTime: timing.arrivalTime,
      flightDuration: timing.flightDuration,
      totalCapacity: randomInt(170, 420),
      seatsAvailable: randomInt(50, 260),
      aircraftType: ['Airbus A320neo', 'Boeing 737 MAX 8', 'Boeing 787 Dreamliner', 'Airbus A350-900', 'Boeing 777-300ER'][index % 5],
      terminalGate: \`Terminal \${randomInt(1, 8)}, Gate \${String(randomInt(1, 40)).padStart(2, '0')}\`,
      price: randomInt(120, 1750),
      flightClass,
      flightType: getFlightType(origin, destination)
    });
  });

  return flights;
}

module.exports = {
  globalAirports,
  globalAirlines,
  searchAirports,
  pickAirportByQuery,
  getAirportsByContinent,
  getRandomAirport,
  calculateDistanceKm,
  calculateFlightTiming,
  buildGlobalFlightSeed,
  countryLookup
};
`;

const seedIndex = content.indexOf(targetFunction);
if (seedIndex === -1) {
  console.error('Could not find buildGlobalFlightSeed in globalAviationData.js');
  process.exit(1);
}

const beforeSeed = content.substring(0, seedIndex);
fs.writeFileSync(filePath, beforeSeed + newCode, 'utf8');
console.log('Successfully updated globalAviationData.js with calculateFlightTiming!');
