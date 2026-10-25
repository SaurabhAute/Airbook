const fs = require('fs');
const path = require('path');

const newAirports = [
  // Existing North America
  { code: 'JFK', icao: 'KJFK', name: 'John F. Kennedy International Airport', city: 'New York', state: 'New York', country: 'United States', countryCode: 'US', region: 'North East', continent: 'North America', latitude: 40.6413, longitude: -73.7781 },
  { code: 'LAX', icao: 'KLAX', name: 'Los Angeles International Airport', city: 'Los Angeles', state: 'California', country: 'United States', countryCode: 'US', region: 'West Coast', continent: 'North America', latitude: 33.9416, longitude: -118.4085 },
  { code: 'ORD', icao: 'KORD', name: 'Chicago O\'Hare International Airport', city: 'Chicago', state: 'Illinois', country: 'United States', countryCode: 'US', region: 'Midwest', continent: 'North America', latitude: 41.9742, longitude: -87.9073 },
  { code: 'SFO', icao: 'KSFO', name: 'San Francisco International Airport', city: 'San Francisco', state: 'California', country: 'United States', countryCode: 'US', region: 'West Coast', continent: 'North America', latitude: 37.6213, longitude: -122.3790 },
  { code: 'MIA', icao: 'KMIA', name: 'Miami International Airport', city: 'Miami', state: 'Florida', country: 'United States', countryCode: 'US', region: 'South East', continent: 'North America', latitude: 25.7959, longitude: -80.2870 },
  { code: 'SEA', icao: 'KSEA', name: 'Seattle-Tacoma International Airport', city: 'Seattle', state: 'Washington', country: 'United States', countryCode: 'US', region: 'North West', continent: 'North America', latitude: 47.4502, longitude: -122.3088 },
  { code: 'DFW', icao: 'KDFW', name: 'Dallas/Fort Worth International Airport', city: 'Dallas', state: 'Texas', country: 'United States', countryCode: 'US', region: 'South Central', continent: 'North America', latitude: 32.8998, longitude: -97.0403 },
  { code: 'YYZ', icao: 'CYYZ', name: 'Toronto Pearson International Airport', city: 'Toronto', state: 'Ontario', country: 'Canada', countryCode: 'CA', region: 'Ontario', continent: 'North America', latitude: 43.6777, longitude: -79.6248 },
  { code: 'YVR', icao: 'CYVR', name: 'Vancouver International Airport', city: 'Vancouver', state: 'British Columbia', country: 'Canada', countryCode: 'CA', region: 'British Columbia', continent: 'North America', latitude: 49.1967, longitude: -123.1815 },
  { code: 'MEX', icao: 'MMMX', name: 'Mexico City International Airport', city: 'Mexico City', state: 'Mexico City', country: 'Mexico', countryCode: 'MX', region: 'Central Mexico', continent: 'North America', latitude: 19.4363, longitude: -99.0721 },
  { code: 'CUN', icao: 'MMUN', name: 'Cancún International Airport', city: 'Cancún', state: 'Quintana Roo', country: 'Mexico', countryCode: 'MX', region: 'Caribbean Coast', continent: 'North America', latitude: 21.0365, longitude: -86.8770 },
  { code: 'ANC', icao: 'PANC', name: 'Ted Stevens Anchorage International Airport', city: 'Anchorage', state: 'Alaska', country: 'United States', countryCode: 'US', region: 'Alaska', continent: 'North America', latitude: 61.1743, longitude: -149.9961 },
  { code: 'ATL', icao: 'KATL', name: 'Hartsfield-Jackson Atlanta International Airport', city: 'Atlanta', state: 'Georgia', country: 'United States', countryCode: 'US', region: 'South East', continent: 'North America', latitude: 33.6407, longitude: -84.4277 },
  { code: 'DEN', icao: 'KDEN', name: 'Denver International Airport', city: 'Denver', state: 'Colorado', country: 'United States', countryCode: 'US', region: 'Mountain', continent: 'North America', latitude: 39.8561, longitude: -104.6737 },
  { code: 'YEG', icao: 'CYEG', name: 'Edmonton International Airport', city: 'Edmonton', state: 'Alberta', country: 'Canada', countryCode: 'CA', region: 'Alberta', continent: 'North America', latitude: 53.3097, longitude: -113.5797 },

  // Existing South America
  { code: 'GRU', icao: 'SBGR', name: 'São Paulo/Guarulhos International Airport', city: 'São Paulo', state: 'São Paulo', country: 'Brazil', countryCode: 'BR', region: 'Southeast', continent: 'South America', latitude: -23.4356, longitude: -46.4731 },
  { code: 'GIG', icao: 'SBGL', name: 'Rio de Janeiro/Galeão International Airport', city: 'Rio de Janeiro', state: 'Rio de Janeiro', country: 'Brazil', countryCode: 'BR', region: 'Southeast', continent: 'South America', latitude: -22.8099, longitude: -43.2505 },
  { code: 'EZE', icao: 'SAEZ', name: 'Ministro Pistarini International Airport', city: 'Buenos Aires', state: 'Buenos Aires', country: 'Argentina', countryCode: 'AR', region: 'Buenos Aires', continent: 'South America', latitude: -34.8222, longitude: -58.5358 },
  { code: 'SCL', icao: 'SCEL', name: 'Arturo Merino Benítez International Airport', city: 'Santiago', state: 'Santiago Metropolitan', country: 'Chile', countryCode: 'CL', region: 'Central Chile', continent: 'South America', latitude: -33.3930, longitude: -70.7858 },
  { code: 'BOG', icao: 'SKBO', name: 'El Dorado International Airport', city: 'Bogotá', state: 'Cundinamarca', country: 'Colombia', countryCode: 'CO', region: 'Andean', continent: 'South America', latitude: 4.7016, longitude: -74.1469 },
  { code: 'LIM', icao: 'SPIM', name: 'Jorge Chávez International Airport', city: 'Lima', state: 'Lima', country: 'Peru', countryCode: 'PE', region: 'Coastal', continent: 'South America', latitude: -12.0219, longitude: -77.1143 },
  { code: 'UIO', icao: 'SEQM', name: 'Mariscal Sucre International Airport', city: 'Quito', state: 'Pichincha', country: 'Ecuador', countryCode: 'EC', region: 'Andean', continent: 'South America', latitude: -0.1292, longitude: -78.3575 },

  // Existing Europe + New Additions
  { code: 'LHR', icao: 'EGLL', name: 'London Heathrow Airport', city: 'London', state: 'England', country: 'United Kingdom', countryCode: 'GB', region: 'England', continent: 'Europe', latitude: 51.4700, longitude: -0.4543 },
  { code: 'CDG', icao: 'LFPG', name: 'Paris Charles de Gaulle Airport', city: 'Paris', state: 'Île-de-France', country: 'France', countryCode: 'FR', region: 'Île-de-France', continent: 'Europe', latitude: 49.0097, longitude: 2.5479 },
  { code: 'FRA', icao: 'EDDF', name: 'Frankfurt Airport', city: 'Frankfurt', state: 'Hesse', country: 'Germany', countryCode: 'DE', region: 'Hesse', continent: 'Europe', latitude: 50.0379, longitude: 8.5622 },
  { code: 'MAD', icao: 'LEMD', name: 'Adolfo Suárez Madrid–Barajas Airport', city: 'Madrid', state: 'Community of Madrid', country: 'Spain', countryCode: 'ES', region: 'Madrid', continent: 'Europe', latitude: 40.4839, longitude: -3.5680 },
  { code: 'BCN', icao: 'LEBL', name: 'Josep Tarradellas Barcelona-El Prat Airport', city: 'Barcelona', state: 'Catalonia', country: 'Spain', countryCode: 'ES', region: 'Catalonia', continent: 'Europe', latitude: 41.2974, longitude: 2.0785 },
  { code: 'FCO', icao: 'LIRF', name: 'Rome Leonardo da Vinci Fiumicino Airport', city: 'Rome', state: 'Lazio', country: 'Italy', countryCode: 'IT', region: 'Lazio', continent: 'Europe', latitude: 41.8003, longitude: 12.2389 },
  { code: 'AMS', icao: 'EHAM', name: 'Amsterdam Airport Schiphol', city: 'Amsterdam', state: 'North Holland', country: 'Netherlands', countryCode: 'NL', region: 'North Holland', continent: 'Europe', latitude: 52.3105, longitude: 4.7683 },
  { code: 'ZRH', icao: 'LSZH', name: 'Zurich Airport', city: 'Zurich', state: 'Zurich', country: 'Switzerland', countryCode: 'CH', region: 'Zurich', continent: 'Europe', latitude: 47.4582, longitude: 8.5555 },
  { code: 'IST', icao: 'LTFM', name: 'Istanbul Airport', city: 'Istanbul', state: 'Istanbul', country: 'Turkey', countryCode: 'TR', region: 'Marmara', continent: 'Europe', latitude: 41.2753, longitude: 28.7519 },
  { code: 'PRG', icao: 'LKPR', name: 'Vaclav Havel Airport Prague', city: 'Prague', state: 'Prague', country: 'Czech Republic', countryCode: 'CZ', region: 'Central Bohemia', continent: 'Europe', latitude: 50.1008, longitude: 14.26 },
  { code: 'SVO', icao: 'UUEE', name: 'Sheremetyevo International Airport', city: 'Moscow', state: 'Moscow', country: 'Russia', countryCode: 'RU', region: 'Central Russia', continent: 'Europe', latitude: 55.9726, longitude: 37.4146 },
  { code: 'LED', icao: 'ULLI', name: 'Pulkovo Airport', city: 'Saint Petersburg', state: 'Saint Petersburg', country: 'Russia', countryCode: 'RU', region: 'Northwest', continent: 'Europe', latitude: 59.8003, longitude: 30.2625 },
  { code: 'OSL', icao: 'ENGM', name: 'Oslo Gardermoen Airport', city: 'Oslo', state: 'Viken', country: 'Norway', countryCode: 'NO', region: 'East Norway', continent: 'Europe', latitude: 60.1939, longitude: 11.1004 },
  { code: 'CPH', icao: 'EKCH', name: 'Copenhagen Airport', city: 'Copenhagen', state: 'Capital Region', country: 'Denmark', countryCode: 'DK', region: 'Zealand', continent: 'Europe', latitude: 55.6180, longitude: 12.6560 },
  { code: 'ARN', icao: 'ESSA', name: 'Stockholm Arlanda Airport', city: 'Stockholm', state: 'Stockholm County', country: 'Sweden', countryCode: 'SE', region: 'Svealand', continent: 'Europe', latitude: 59.6519, longitude: 17.9186 },
  { code: 'EDI', icao: 'EGPH', name: 'Edinburgh Airport', city: 'Edinburgh', state: 'Scotland', country: 'United Kingdom', countryCode: 'GB', region: 'Scotland', continent: 'Europe', latitude: 55.9500, longitude: -3.3725 },
  
  // Existing Asia + New Additions
  { code: 'DXB', icao: 'OMDB', name: 'Dubai International Airport', city: 'Dubai', state: 'Dubai', country: 'United Arab Emirates', countryCode: 'AE', region: 'Gulf', continent: 'Asia', latitude: 25.2532, longitude: 55.3657 },
  { code: 'AUH', icao: 'OMAA', name: 'Zayed International Airport', city: 'Abu Dhabi', state: 'Abu Dhabi', country: 'United Arab Emirates', countryCode: 'AE', region: 'Gulf', continent: 'Asia', latitude: 24.4330, longitude: 54.6511 },
  { code: 'DOH', icao: 'OTHH', name: 'Hamad International Airport', city: 'Doha', state: 'Doha', country: 'Qatar', countryCode: 'QA', region: 'Gulf', continent: 'Asia', latitude: 25.2731, longitude: 51.6081 },
  { code: 'RUH', icao: 'OERK', name: 'King Khalid International Airport', city: 'Riyadh', state: 'Riyadh', country: 'Saudi Arabia', countryCode: 'SA', region: 'Central', continent: 'Asia', latitude: 24.9576, longitude: 46.6988 },
  { code: 'DEL', icao: 'VIDP', name: 'Indira Gandhi International Airport', city: 'New Delhi', state: 'Delhi', country: 'India', countryCode: 'IN', region: 'North India', continent: 'Asia', latitude: 28.5562, longitude: 77.1000 },
  { code: 'BOM', icao: 'VABB', name: 'Chhatrapati Shivaji Maharaj International Airport', city: 'Mumbai', state: 'Maharashtra', country: 'India', countryCode: 'IN', region: 'West India', continent: 'Asia', latitude: 19.0896, longitude: 72.8656 },
  { code: 'BLR', icao: 'VOBL', name: 'Kempegowda International Airport', city: 'Bengaluru', state: 'Karnataka', country: 'India', countryCode: 'IN', region: 'South India', continent: 'Asia', latitude: 13.1986, longitude: 77.7066 },
  { code: 'MAA', icao: 'VOMM', name: 'Chennai International Airport', city: 'Chennai', state: 'Tamil Nadu', country: 'India', countryCode: 'IN', region: 'South India', continent: 'Asia', latitude: 12.9941, longitude: 80.1709 },
  { code: 'SIN', icao: 'WSSS', name: 'Singapore Changi Airport', city: 'Singapore', state: 'Singapore', country: 'Singapore', countryCode: 'SG', region: 'Southeast Asia', continent: 'Asia', latitude: 1.3644, longitude: 103.9915 },
  { code: 'BKK', icao: 'VTBS', name: 'Suvarnabhumi Airport', city: 'Bangkok', state: 'Bangkok', country: 'Thailand', countryCode: 'TH', region: 'Central', continent: 'Asia', latitude: 13.6900, longitude: 100.7501 },
  { code: 'KUL', icao: 'WMKK', name: 'Kuala Lumpur International Airport', city: 'Kuala Lumpur', state: 'Selangor', country: 'Malaysia', countryCode: 'MY', region: 'Peninsular Malaysia', continent: 'Asia', latitude: 2.7456, longitude: 101.7072 },
  { code: 'CGK', icao: 'WIII', name: 'Soekarno–Hatta International Airport', city: 'Jakarta', state: 'Jakarta', country: 'Indonesia', countryCode: 'ID', region: 'Java', continent: 'Asia', latitude: -6.1256, longitude: 106.6558 },
  { code: 'SGN', icao: 'VVTS', name: 'Tan Son Nhat International Airport', city: 'Ho Chi Minh City', state: 'Ho Chi Minh City', country: 'Vietnam', countryCode: 'VN', region: 'South', continent: 'Asia', latitude: 10.8188, longitude: 106.6519 },
  { code: 'NRT', icao: 'RJAA', name: 'Narita International Airport', city: 'Tokyo', state: 'Chiba', country: 'Japan', countryCode: 'JP', region: 'Kanto', continent: 'Asia', latitude: 35.7720, longitude: 140.3929 },
  { code: 'HND', icao: 'RJTT', name: 'Tokyo Haneda Airport', city: 'Tokyo', state: 'Tokyo', country: 'Japan', countryCode: 'JP', region: 'Kanto', continent: 'Asia', latitude: 35.5494, longitude: 139.7798 },
  { code: 'KIX', icao: 'RJBB', name: 'Kansai International Airport', city: 'Osaka', state: 'Osaka', country: 'Japan', countryCode: 'JP', region: 'Kinki', continent: 'Asia', latitude: 34.4347, longitude: 135.2441 },
  { code: 'PEK', icao: 'ZBAA', name: 'Beijing Capital International Airport', city: 'Beijing', state: 'Beijing', country: 'China', countryCode: 'CN', region: 'North China', continent: 'Asia', latitude: 40.0799, longitude: 116.6031 },
  { code: 'PVG', icao: 'ZSPD', name: 'Shanghai Pudong International Airport', city: 'Shanghai', state: 'Shanghai', country: 'China', countryCode: 'CN', region: 'East China', continent: 'Asia', latitude: 31.1443, longitude: 121.8083 },
  { code: 'CAN', icao: 'ZGGG', name: 'Guangzhou Baiyun International Airport', city: 'Guangzhou', state: 'Guangdong', country: 'China', countryCode: 'CN', region: 'South China', continent: 'Asia', latitude: 23.3924, longitude: 113.2988 },
  { code: 'HKG', icao: 'VHHH', name: 'Hong Kong International Airport', city: 'Hong Kong', state: 'Hong Kong', country: 'Hong Kong', countryCode: 'HK', region: 'South China', continent: 'Asia', latitude: 22.3080, longitude: 113.9185 },
  { code: 'ICN', icao: 'RKSI', name: 'Incheon International Airport', city: 'Seoul', state: 'Incheon', country: 'South Korea', countryCode: 'KR', region: 'Seoul Region', continent: 'Asia', latitude: 37.4602, longitude: 126.4407 },
  { code: 'KHI', icao: 'OPKC', name: 'Jinnah International Airport', city: 'Karachi', state: 'Sindh', country: 'Pakistan', countryCode: 'PK', region: 'Sindh', continent: 'Asia', latitude: 24.9065, longitude: 67.1608 },
  { code: 'MCT', icao: 'OOMS', name: 'Muscat International Airport', city: 'Muscat', state: 'Muscat', country: 'Oman', countryCode: 'OM', region: 'Muscat', continent: 'Asia', latitude: 23.5933, longitude: 58.2844 },
  { code: 'MNL', icao: 'RPLL', name: 'Ninoy Aquino International Airport', city: 'Manila', state: 'Metro Manila', country: 'Philippines', countryCode: 'PH', region: 'Luzon', continent: 'Asia', latitude: 14.5086, longitude: 121.0194 },
  { code: 'TPE', icao: 'RCTP', name: 'Taoyuan International Airport', city: 'Taipei', state: 'Taoyuan', country: 'Taiwan', countryCode: 'TW', region: 'Northern Taiwan', continent: 'Asia', latitude: 25.0777, longitude: 121.2328 },
  { code: 'PUS', icao: 'RKPK', name: 'Gimhae International Airport', city: 'Busan', state: 'Busan', country: 'South Korea', countryCode: 'KR', region: 'Yeongnam', continent: 'Asia', latitude: 35.1795, longitude: 128.9382 },
  { code: 'FUK', icao: 'RJFF', name: 'Fukuoka Airport', city: 'Fukuoka', state: 'Fukuoka', country: 'Japan', countryCode: 'JP', region: 'Kyushu', continent: 'Asia', latitude: 33.5859, longitude: 130.4507 },
  
  // Existing Africa + New Additions
  { code: 'CAI', icao: 'HECA', name: 'Cairo International Airport', city: 'Cairo', state: 'Cairo', country: 'Egypt', countryCode: 'EG', region: 'Nile Delta', continent: 'Africa', latitude: 30.1219, longitude: 31.4056 },
  { code: 'JNB', icao: 'FAOR', name: 'O. R. Tambo International Airport', city: 'Johannesburg', state: 'Gauteng', country: 'South Africa', countryCode: 'ZA', region: 'Gauteng', continent: 'Africa', latitude: -26.1367, longitude: 28.2411 },
  { code: 'CPT', icao: 'FACT', name: 'Cape Town International Airport', city: 'Cape Town', state: 'Western Cape', country: 'South Africa', countryCode: 'ZA', region: 'Western Cape', continent: 'Africa', latitude: -33.9715, longitude: 18.6021 },
  { code: 'NBO', icao: 'HKJK', name: 'Jomo Kenyatta International Airport', city: 'Nairobi', state: 'Nairobi County', country: 'Kenya', countryCode: 'KE', region: 'Central', continent: 'Africa', latitude: -1.3192, longitude: 36.9275 },
  { code: 'CMN', icao: 'GMMN', name: 'Mohammed V International Airport', city: 'Casablanca', state: 'Casablanca-Settat', country: 'Morocco', countryCode: 'MA', region: 'North Atlantic', continent: 'Africa', latitude: 33.3675, longitude: -7.5899 },
  { code: 'ADD', icao: 'HAAB', name: 'Bole International Airport', city: 'Addis Ababa', state: 'Addis Ababa', country: 'Ethiopia', countryCode: 'ET', region: 'Horn of Africa', continent: 'Africa', latitude: 8.9778, longitude: 38.7993 },
  { code: 'ACC', icao: 'DGAA', name: 'Kotoka International Airport', city: 'Accra', state: 'Greater Accra', country: 'Ghana', countryCode: 'GH', region: 'West Africa', continent: 'Africa', latitude: 5.6051, longitude: -0.1667 },
  { code: 'LOS', icao: 'DNMM', name: 'Murtala Muhammed International Airport', city: 'Lagos', state: 'Lagos State', country: 'Nigeria', countryCode: 'NG', region: 'West Africa', continent: 'Africa', latitude: 6.5773, longitude: 3.3211 },
  { code: 'FIH', icao: 'FZAA', name: 'N\'djili Airport', city: 'Kinshasa', state: 'Kinshasa', country: 'Democratic Republic of the Congo', countryCode: 'CD', region: 'Central Africa', continent: 'Africa', latitude: -4.3857, longitude: 15.4446 },
  { code: 'DKR', icao: 'GOOY', name: 'Léopold Sédar Senghor International Airport', city: 'Dakar', state: 'Dakar', country: 'Senegal', countryCode: 'SN', region: 'West Africa', continent: 'Africa', latitude: 14.7397, longitude: -17.4902 },
  { code: 'LUN', icao: 'FLKK', name: 'Kenneth Kaunda International Airport', city: 'Lusaka', state: 'Lusaka', country: 'Zambia', countryCode: 'ZM', region: 'Southern Africa', continent: 'Africa', latitude: -15.3308, longitude: 28.4526 },
  { code: 'HRE', icao: 'FVHA', name: 'Robert Gabriel Mugabe International Airport', city: 'Harare', state: 'Harare', country: 'Zimbabwe', countryCode: 'ZW', region: 'Southern Africa', continent: 'Africa', latitude: -17.9318, longitude: 31.0928 },

  // Existing Oceania + New Additions
  { code: 'SYD', icao: 'YSSY', name: 'Sydney Kingsford Smith Airport', city: 'Sydney', state: 'New South Wales', country: 'Australia', countryCode: 'AU', region: 'New South Wales', continent: 'Oceania', latitude: -33.9399, longitude: 151.1753 },
  { code: 'MEL', icao: 'YMML', name: 'Melbourne Airport', city: 'Melbourne', state: 'Victoria', country: 'Australia', countryCode: 'AU', region: 'Victoria', continent: 'Oceania', latitude: -37.6690, longitude: 144.8410 },
  { code: 'AKL', icao: 'NZAA', name: 'Auckland Airport', city: 'Auckland', state: 'Auckland', country: 'New Zealand', countryCode: 'NZ', region: 'North Island', continent: 'Oceania', latitude: -37.0082, longitude: 174.7850 },
  { code: 'PER', icao: 'YPPH', name: 'Perth Airport', city: 'Perth', state: 'Western Australia', country: 'Australia', countryCode: 'AU', region: 'Western Australia', continent: 'Oceania', latitude: -31.9403, longitude: 115.9671 },
  { code: 'NAN', icao: 'NFFN', name: 'Nadi International Airport', city: 'Nadi', state: 'Ba', country: 'Fiji', countryCode: 'FJ', region: 'Western', continent: 'Oceania', latitude: -17.7553, longitude: 177.4431 },
  { code: 'POM', icao: 'AYPY', name: 'Jacksons International Airport', city: 'Port Moresby', state: 'National Capital District', country: 'Papua New Guinea', countryCode: 'PG', region: 'Southern', continent: 'Oceania', latitude: -9.4433, longitude: 147.2200 },
  { code: 'NOU', icao: 'NWWW', name: 'La Tontouta International Airport', city: 'Nouméa', state: 'South Province', country: 'New Caledonia', countryCode: 'NC', region: 'Pacific', continent: 'Oceania', latitude: -22.0145, longitude: 166.2127 },
  { code: 'SPN', icao: 'PGSN', name: 'Saipan International Airport', city: 'Saipan', state: 'Saipan', country: 'Northern Mariana Islands', countryCode: 'MP', region: 'Pacific', continent: 'Oceania', latitude: 15.1189, longitude: 145.7294 },

  // --- Ocean, Sea and Unique Intercontinental Bridges ---
  // Indian Ocean
  { code: 'MRU', icao: 'FIMP', name: 'Sir Seewoosagur Ramgoolam International Airport', city: 'Port Louis', state: 'Port Louis', country: 'Mauritius', countryCode: 'MU', region: 'Indian Ocean', continent: 'Africa', latitude: -20.4302, longitude: 57.6772 },
  { code: 'SEZ', icao: 'FSIA', name: 'Seychelles International Airport', city: 'Victoria', state: 'Mahé', country: 'Seychelles', countryCode: 'SC', region: 'Indian Ocean', continent: 'Africa', latitude: -4.6743, longitude: 55.5217 },
  { code: 'MLE', icao: 'VRMM', name: 'Velana International Airport', city: 'Malé', state: 'Kaafu Atoll', country: 'Maldives', countryCode: 'MV', region: 'Indian Ocean', continent: 'Asia', latitude: 4.1918, longitude: 73.5291 },
  { code: 'RUN', icao: 'FMEE', name: 'Roland Garros Airport', city: 'Saint-Denis', state: 'Réunion', country: 'France', countryCode: 'RE', region: 'Indian Ocean', continent: 'Africa', latitude: -20.8874, longitude: 55.5153 },
  // Pacific Ocean
  { code: 'HNL', icao: 'PHNL', name: 'Daniel K. Inouye International Airport', city: 'Honolulu', state: 'Hawaii', country: 'United States', countryCode: 'US', region: 'Hawaii', continent: 'North America', latitude: 21.3186, longitude: -157.9224 },
  { code: 'PPT', icao: 'NTAA', name: 'Faa\'a International Airport', city: 'Papeete', state: 'Tahiti', country: 'French Polynesia', countryCode: 'PF', region: 'Pacific', continent: 'Oceania', latitude: -17.5538, longitude: -149.6074 },
  { code: 'GUM', icao: 'PGUM', name: 'Antonio B. Won Pat International Airport', city: 'Tamuning', state: 'Guam', country: 'United States', countryCode: 'GU', region: 'Pacific', continent: 'Oceania', latitude: 13.4834, longitude: 144.7960 },
  // Atlantic Ocean
  { code: 'KEF', icao: 'BIKF', name: 'Keflavík International Airport', city: 'Reykjavík', state: 'Suðurnes', country: 'Iceland', countryCode: 'IS', region: 'Atlantic', continent: 'Europe', latitude: 63.9850, longitude: -22.6055 },
  { code: 'PDL', icao: 'LPPD', name: 'João Paulo II Airport', city: 'Ponta Delgada', state: 'Azores', country: 'Portugal', countryCode: 'PT', region: 'Atlantic', continent: 'Europe', latitude: 37.7411, longitude: -25.6980 },
  { code: 'BDA', icao: 'TXKF', name: 'L.F. Wade International Airport', city: 'St. George\'s', state: 'St. George\'s', country: 'Bermuda', countryCode: 'BM', region: 'Atlantic', continent: 'North America', latitude: 32.3640, longitude: -64.6787 },
  { code: 'SID', icao: 'GVAC', name: 'Amílcar Cabral International Airport', city: 'Espargos', state: 'Sal', country: 'Cape Verde', countryCode: 'CV', region: 'Atlantic', continent: 'Africa', latitude: 16.7339, longitude: -22.9493 },
  // Arctic
  { code: 'LYR', icao: 'ENSB', name: 'Svalbard Airport, Longyear', city: 'Longyearbyen', state: 'Svalbard', country: 'Norway', countryCode: 'NO', region: 'Arctic', continent: 'Europe', latitude: 78.2460, longitude: 15.4655 },
  { code: 'BOO', icao: 'ENBO', name: 'Bodø Airport', city: 'Bodø', state: 'Nordland', country: 'Norway', countryCode: 'NO', region: 'Arctic', continent: 'Europe', latitude: 67.2691, longitude: 14.3652 },
  // Mediterranean Sea
  { code: 'ATH', icao: 'LGAV', name: 'Athens International Airport', city: 'Athens', state: 'Attica', country: 'Greece', countryCode: 'GR', region: 'Mediterranean', continent: 'Europe', latitude: 37.9363, longitude: 23.9444 },
  { code: 'MLA', icao: 'LMML', name: 'Malta International Airport', city: 'Luqa', state: 'Southern Harbour', country: 'Malta', countryCode: 'MT', region: 'Mediterranean', continent: 'Europe', latitude: 35.8574, longitude: 14.4775 },
  { code: 'LCA', icao: 'LCLK', name: 'Larnaca International Airport', city: 'Larnaca', state: 'Larnaca', country: 'Cyprus', countryCode: 'CY', region: 'Mediterranean', continent: 'Europe', latitude: 34.8751, longitude: 33.6248 },
  // Black Sea
  { code: 'BOJ', icao: 'LBBG', name: 'Burgas Airport', city: 'Burgas', state: 'Burgas', country: 'Bulgaria', countryCode: 'BG', region: 'Black Sea', continent: 'Europe', latitude: 42.5695, longitude: 27.5152 },
  { code: 'TBS', icao: 'UGTB', name: 'Tbilisi International Airport', city: 'Tbilisi', state: 'Tbilisi', country: 'Georgia', countryCode: 'GE', region: 'Caucasus', continent: 'Asia', latitude: 41.6691, longitude: 44.9547 },
  // Red Sea
  { code: 'JED', icao: 'OEJN', name: 'King Abdulaziz International Airport', city: 'Jeddah', state: 'Mecca', country: 'Saudi Arabia', countryCode: 'SA', region: 'Red Sea', continent: 'Asia', latitude: 21.6795, longitude: 39.1565 },
  { code: 'HRG', icao: 'HEGN', name: 'Hurghada International Airport', city: 'Hurghada', state: 'Red Sea', country: 'Egypt', countryCode: 'EG', region: 'Red Sea', continent: 'Africa', latitude: 27.1783, longitude: 33.7994 },
  // Caribbean Sea
  { code: 'SJU', icao: 'TJSJ', name: 'Luis Muñoz Marín International Airport', city: 'San Juan', state: 'Puerto Rico', country: 'United States', countryCode: 'US', region: 'Caribbean', continent: 'North America', latitude: 18.4394, longitude: -66.0018 },
  { code: 'NAS', icao: 'MYNN', name: 'Lynden Pindling International Airport', city: 'Nassau', state: 'New Providence', country: 'Bahamas', countryCode: 'BS', region: 'Caribbean', continent: 'North America', latitude: 25.0389, longitude: -77.4662 },
  { code: 'MBJ', icao: 'MKJS', name: 'Sangster International Airport', city: 'Montego Bay', state: 'St. James', country: 'Jamaica', countryCode: 'JM', region: 'Caribbean', continent: 'North America', latitude: 18.5037, longitude: -77.9133 },
  { code: 'PUJ', icao: 'MDPC', name: 'Punta Cana International Airport', city: 'Punta Cana', state: 'La Altagracia', country: 'Dominican Republic', countryCode: 'DO', region: 'Caribbean', continent: 'North America', latitude: 18.5673, longitude: -68.3634 }
];

const newAirlines = [
  'Delta Air Lines', 'American Airlines', 'United Airlines', 'Southwest Airlines', 'Alaska Airlines',
  'JetBlue', 'Spirit', 'Frontier', 'Emirates', 'Singapore Airlines', 'Qatar Airways', 'British Airways',
  'Lufthansa', 'Swiss International Air Lines', 'Cathay Pacific', 'Japan Airlines (JAL)', 'All Nippon Airways (ANA)',
  'Etihad Airways', 'Qantas Airways', 'Korean Air', 'KLM Royal Dutch Airlines', 'Air France', 'Turkish Airlines',
  'Air India', 'Air Canada', 'Air China', 'China Eastern Airlines', 'Aeroflot Russian Airlines', 'IndiGo Airlines',
  'LATAM Airlines', 'Iberia', 'Air New Zealand', 'Royal Air Maroc',
  // New airlines for islands and specialized routes
  'Hawaiian Airlines', 'Fiji Airways', 'Air Mauritius', 'Icelandair', 'TAP Air Portugal', 'Copa Airlines',
  'Caribbean Airlines', 'Ethiopian Airlines', 'EgyptAir', 'South African Airways', 'Kenya Airways',
  'Gulf Air', 'Oman Air', 'Saudia', 'Philippine Airlines', 'EVA Air', 'Air Tahiti Nui'
];

const fileContent = fs.readFileSync(path.join(__dirname, '../utils/globalAviationData.js'), 'utf8');

const updatedAirportsCode = `const globalAirports = ${JSON.stringify(newAirports, null, 2)};`;
const updatedAirlinesCode = `const globalAirlines = ${JSON.stringify(newAirlines, null, 2)};`;

let newFileContent = fileContent.replace(/const globalAirports = \[[\s\S]*?\];/, updatedAirportsCode);
newFileContent = newFileContent.replace(/const globalAirlines = \[[\s\S]*?\];/, updatedAirlinesCode);

fs.writeFileSync(path.join(__dirname, '../utils/globalAviationData.js'), newFileContent, 'utf8');
console.log('Successfully updated globalAviationData.js');
