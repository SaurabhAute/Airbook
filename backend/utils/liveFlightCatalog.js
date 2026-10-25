const liveAirports = [
  { code: 'JFK', city: 'New York', country: 'United States', airport: 'John F. Kennedy International Airport (JFK)', lat: 40.6413, lng: -73.7781 },
  { code: 'LAX', city: 'Los Angeles', country: 'United States', airport: 'Los Angeles International Airport (LAX)', lat: 33.9416, lng: -118.4085 },
  { code: 'ORD', city: 'Chicago', country: 'United States', airport: "Chicago O'Hare International Airport (ORD)", lat: 41.9742, lng: -87.9073 },
  { code: 'SFO', city: 'San Francisco', country: 'United States', airport: 'San Francisco International Airport (SFO)', lat: 37.6213, lng: -122.3790 },
  { code: 'MIA', city: 'Miami', country: 'United States', airport: 'Miami International Airport (MIA)', lat: 25.7959, lng: -80.2870 },
  { code: 'SEA', city: 'Seattle', country: 'United States', airport: 'Seattle-Tacoma International Airport (SEA)', lat: 47.4502, lng: -122.3088 },
  { code: 'YYZ', city: 'Toronto', country: 'Canada', airport: 'Toronto Pearson International Airport (YYZ)', lat: 43.6777, lng: -79.6248 },
  { code: 'YVR', city: 'Vancouver', country: 'Canada', airport: 'Vancouver International Airport (YVR)', lat: 49.1967, lng: -123.1815 },
  { code: 'MEX', city: 'Mexico City', country: 'Mexico', airport: 'Benito Juárez International Airport (MEX)', lat: 19.4363, lng: -99.0721 },
  { code: 'CUN', city: 'Cancun', country: 'Mexico', airport: 'Cancún International Airport (CUN)', lat: 21.0365, lng: -86.8770 },
  { code: 'GRU', city: 'São Paulo', country: 'Brazil', airport: 'São Paulo/Guarulhos International Airport (GRU)', lat: -23.4356, lng: -46.4731 },
  { code: 'GIG', city: 'Rio de Janeiro', country: 'Brazil', airport: 'Rio de Janeiro/Galeão International Airport (GIG)', lat: -22.8099, lng: -43.2505 },
  { code: 'EZE', city: 'Buenos Aires', country: 'Argentina', airport: 'Ministro Pistarini International Airport (EZE)', lat: -34.8222, lng: -58.5358 },
  { code: 'SCL', city: 'Santiago', country: 'Chile', airport: 'Arturo Merino Benítez International Airport (SCL)', lat: -33.3930, lng: -70.7858 },
  { code: 'BOG', city: 'Bogota', country: 'Colombia', airport: 'El Dorado International Airport (BOG)', lat: 4.7016, lng: -74.1469 },
  { code: 'LHR', city: 'London', country: 'United Kingdom', airport: 'London Heathrow Airport (LHR)', lat: 51.4700, lng: -0.4543 },
  { code: 'CDG', city: 'Paris', country: 'France', airport: 'Paris Charles de Gaulle Airport (CDG)', lat: 49.0097, lng: 2.5479 },
  { code: 'FRA', city: 'Frankfurt', country: 'Germany', airport: 'Frankfurt Airport (FRA)', lat: 50.0379, lng: 8.5622 },
  { code: 'MAD', city: 'Madrid', country: 'Spain', airport: 'Adolfo Suárez Madrid–Barajas Airport (MAD)', lat: 40.4839, lng: -3.5680 },
  { code: 'BCN', city: 'Barcelona', country: 'Spain', airport: 'Josep Tarradellas Barcelona-El Prat Airport (BCN)', lat: 41.2974, lng: 2.0785 },
  { code: 'FCO', city: 'Rome', country: 'Italy', airport: 'Rome Leonardo da Vinci Fiumicino Airport (FCO)', lat: 41.8003, lng: 12.2389 },
  { code: 'AMS', city: 'Amsterdam', country: 'Netherlands', airport: 'Amsterdam Airport Schiphol (AMS)', lat: 52.3105, lng: 4.7683 },
  { code: 'ZRH', city: 'Zurich', country: 'Switzerland', airport: 'Zurich Airport (ZRH)', lat: 47.4582, lng: 8.5555 },
  { code: 'IST', city: 'Istanbul', country: 'Turkey', airport: 'Istanbul Airport (IST)', lat: 41.2753, lng: 28.7519 },
  { code: 'DXB', city: 'Dubai', country: 'United Arab Emirates', airport: 'Dubai International Airport (DXB)', lat: 25.2532, lng: 55.3657 },
  { code: 'AUH', city: 'Abu Dhabi', country: 'United Arab Emirates', airport: 'Zayed International Airport (AUH)', lat: 24.4330, lng: 54.6511 },
  { code: 'DOH', city: 'Doha', country: 'Qatar', airport: 'Hamad International Airport (DOH)', lat: 25.2731, lng: 51.6081 },
  { code: 'RUH', city: 'Riyadh', country: 'Saudi Arabia', airport: 'King Khalid International Airport (RUH)', lat: 24.9576, lng: 46.6988 },
  { code: 'CAI', city: 'Cairo', country: 'Egypt', airport: 'Cairo International Airport (CAI)', lat: 30.1219, lng: 31.4056 },
  { code: 'JNB', city: 'Johannesburg', country: 'South Africa', airport: 'O. R. Tambo International Airport (JNB)', lat: -26.1367, lng: 28.2411 },
  { code: 'CPT', city: 'Cape Town', country: 'South Africa', airport: 'Cape Town International Airport (CPT)', lat: -33.9715, lng: 18.6021 },
  { code: 'NBO', city: 'Nairobi', country: 'Kenya', airport: 'Jomo Kenyatta International Airport (NBO)', lat: -1.3192, lng: 36.9275 },
  { code: 'CMN', city: 'Casablanca', country: 'Morocco', airport: 'Mohammed V International Airport (CMN)', lat: 33.3675, lng: -7.5899 },
  { code: 'SVO', city: 'Moscow', country: 'Russia', airport: 'Sheremetyevo International Airport (SVO)', lat: 55.9726, lng: 37.4146 },
  { code: 'LED', city: 'Saint Petersburg', country: 'Russia', airport: 'Pulkovo Airport (LED)', lat: 59.8003, lng: 30.2625 },
  { code: 'VVO', city: 'Vladivostok', country: 'Russia', airport: 'Vladivostok International Airport (VVO)', lat: 43.3990, lng: 132.1480 },
  { code: 'NRT', city: 'Tokyo', country: 'Japan', airport: 'Narita International Airport (NRT)', lat: 35.7720, lng: 140.3929 },
  { code: 'HND', city: 'Tokyo', country: 'Japan', airport: 'Tokyo Haneda Airport (HND)', lat: 35.5494, lng: 139.7798 },
  { code: 'KIX', city: 'Osaka', country: 'Japan', airport: 'Kansai International Airport (KIX)', lat: 34.4347, lng: 135.2441 },
  { code: 'PEK', city: 'Beijing', country: 'China', airport: 'Beijing Capital International Airport (PEK)', lat: 40.0799, lng: 116.6031 },
  { code: 'PVG', city: 'Shanghai', country: 'China', airport: 'Shanghai Pudong International Airport (PVG)', lat: 31.1443, lng: 121.8083 },
  { code: 'CAN', city: 'Guangzhou', country: 'China', airport: 'Guangzhou Baiyun International Airport (CAN)', lat: 23.3924, lng: 113.2988 },
  { code: 'HKG', city: 'Hong Kong', country: 'China', airport: 'Hong Kong International Airport (HKG)', lat: 22.3080, lng: 113.9185 },
  { code: 'ICN', city: 'Seoul', country: 'South Korea', airport: 'Incheon International Airport (ICN)', lat: 37.4602, lng: 126.4407 },
  { code: 'DEL', city: 'New Delhi', country: 'India', airport: 'Indira Gandhi International Airport (DEL)', lat: 28.5562, lng: 77.1000 },
  { code: 'BOM', city: 'Mumbai', country: 'India', airport: 'Chhatrapati Shivaji Maharaj International Airport (BOM)', lat: 19.0896, lng: 72.8656 },
  { code: 'BLR', city: 'Bengaluru', country: 'India', airport: 'Kempegowda International Airport (BLR)', lat: 13.1986, lng: 77.7066 },
  { code: 'MAA', city: 'Chennai', country: 'India', airport: 'Chennai International Airport (MAA)', lat: 12.9941, lng: 80.1709 },
  { code: 'SIN', city: 'Singapore', country: 'Singapore', airport: 'Singapore Changi Airport (SIN)', lat: 1.3644, lng: 103.9915 },
  { code: 'BKK', city: 'Bangkok', country: 'Thailand', airport: 'Suvarnabhumi Airport (BKK)', lat: 13.6900, lng: 100.7501 },
  { code: 'KUL', city: 'Kuala Lumpur', country: 'Malaysia', airport: 'Kuala Lumpur International Airport (KUL)', lat: 2.7456, lng: 101.7072 },
  { code: 'CGK', city: 'Jakarta', country: 'Indonesia', airport: 'Soekarno–Hatta International Airport (CGK)', lat: -6.1256, lng: 106.6558 },
  { code: 'SGN', city: 'Ho Chi Minh City', country: 'Vietnam', airport: 'Tan Son Nhat International Airport (SGN)', lat: 10.8188, lng: 106.6519 },
  { code: 'SYD', city: 'Sydney', country: 'Australia', airport: 'Sydney Kingsford Smith Airport (SYD)', lat: -33.9399, lng: 151.1753 },
  { code: 'MEL', city: 'Melbourne', country: 'Australia', airport: 'Melbourne Airport (MEL)', lat: -37.6690, lng: 144.8410 },
  { code: 'AKL', city: 'Auckland', country: 'New Zealand', airport: 'Auckland Airport (AKL)', lat: -37.0082, lng: 174.7850 }
];

const liveAirlines = [
  'Delta Air Lines',
  'American Airlines',
  'United Airlines',
  'Southwest Airlines',
  'Alaska Airlines',
  'JetBlue',
  'Spirit',
  'Frontier',
  'Emirates',
  'Singapore Airlines',
  'Qatar Airways',
  'British Airways',
  'Lufthansa',
  'Swiss International Air Lines',
  'Cathay Pacific',
  'Japan Airlines (JAL)',
  'All Nippon Airways (ANA)',
  'Etihad Airways',
  'Qantas Airways',
  'Korean Air',
  'KLM Royal Dutch Airlines',
  'Air France',
  'Turkish Airlines',
  'Air India',
  'Air Canada',
  'Air China',
  'China Eastern Airlines',
  'Aeroflot Russian Airlines',
  'IndiGo Airlines'
];

const findAirlineForRoute = (originCode, destinationCode) => {
  const origin = liveAirports.find((airport) => airport.code === originCode);
  const destination = liveAirports.find((airport) => airport.code === destinationCode);

  if (!origin || !destination) {
    return liveAirlines[Math.floor(Math.random() * liveAirlines.length)];
  }

  if (origin.country === destination.country) {
    return liveAirlines.filter((airline) => !['Emirates', 'Qatar Airways', 'British Airways', 'Lufthansa', 'Singapore Airlines', 'Cathay Pacific', 'Japan Airlines (JAL)', 'All Nippon Airways (ANA)', 'Etihad Airways', 'Qantas Airways', 'Korean Air', 'KLM Royal Dutch Airlines', 'Air France', 'Turkish Airlines'].includes(airline))[Math.floor(Math.random() * 8)] || 'Delta Air Lines';
  }

  return liveAirlines[Math.floor(Math.random() * liveAirlines.length)];
};

const getLiveAirportMatch = (query) => {
  if (!query) return null;
  const value = query.toLowerCase().trim();

  return liveAirports.find((airport) => 
    airport.code.toLowerCase() === value ||
    airport.city.toLowerCase().includes(value) ||
    airport.country.toLowerCase().includes(value) ||
    airport.airport.toLowerCase().includes(value)
  );
};

const getRandomLiveAirport = () => liveAirports[Math.floor(Math.random() * liveAirports.length)];

module.exports = {
  liveAirports,
  liveAirlines,
  findAirlineForRoute,
  getLiveAirportMatch,
  getRandomLiveAirport
};
