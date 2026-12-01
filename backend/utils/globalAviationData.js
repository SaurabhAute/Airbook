const globalAirports = [
  {
    "code": "JFK",
    "icao": "KJFK",
    "name": "John F. Kennedy International Airport",
    "city": "New York",
    "state": "New York",
    "country": "United States",
    "countryCode": "US",
    "region": "North East",
    "continent": "North America",
    "latitude": 40.6413,
    "longitude": -73.7781
  },
  {
    "code": "LAX",
    "icao": "KLAX",
    "name": "Los Angeles International Airport",
    "city": "Los Angeles",
    "state": "California",
    "country": "United States",
    "countryCode": "US",
    "region": "West Coast",
    "continent": "North America",
    "latitude": 33.9416,
    "longitude": -118.4085
  },
  {
    "code": "ORD",
    "icao": "KORD",
    "name": "Chicago O'Hare International Airport",
    "city": "Chicago",
    "state": "Illinois",
    "country": "United States",
    "countryCode": "US",
    "region": "Midwest",
    "continent": "North America",
    "latitude": 41.9742,
    "longitude": -87.9073
  },
  {
    "code": "SFO",
    "icao": "KSFO",
    "name": "San Francisco International Airport",
    "city": "San Francisco",
    "state": "California",
    "country": "United States",
    "countryCode": "US",
    "region": "West Coast",
    "continent": "North America",
    "latitude": 37.6213,
    "longitude": -122.379
  },
  {
    "code": "MIA",
    "icao": "KMIA",
    "name": "Miami International Airport",
    "city": "Miami",
    "state": "Florida",
    "country": "United States",
    "countryCode": "US",
    "region": "South East",
    "continent": "North America",
    "latitude": 25.7959,
    "longitude": -80.287
  },
  {
    "code": "SEA",
    "icao": "KSEA",
    "name": "Seattle-Tacoma International Airport",
    "city": "Seattle",
    "state": "Washington",
    "country": "United States",
    "countryCode": "US",
    "region": "North West",
    "continent": "North America",
    "latitude": 47.4502,
    "longitude": -122.3088
  },
  {
    "code": "DFW",
    "icao": "KDFW",
    "name": "Dallas/Fort Worth International Airport",
    "city": "Dallas",
    "state": "Texas",
    "country": "United States",
    "countryCode": "US",
    "region": "South Central",
    "continent": "North America",
    "latitude": 32.8998,
    "longitude": -97.0403
  },
  {
    "code": "YYZ",
    "icao": "CYYZ",
    "name": "Toronto Pearson International Airport",
    "city": "Toronto",
    "state": "Ontario",
    "country": "Canada",
    "countryCode": "CA",
    "region": "Ontario",
    "continent": "North America",
    "latitude": 43.6777,
    "longitude": -79.6248
  },
  {
    "code": "YVR",
    "icao": "CYVR",
    "name": "Vancouver International Airport",
    "city": "Vancouver",
    "state": "British Columbia",
    "country": "Canada",
    "countryCode": "CA",
    "region": "British Columbia",
    "continent": "North America",
    "latitude": 49.1967,
    "longitude": -123.1815
  },
  {
    "code": "MEX",
    "icao": "MMMX",
    "name": "Mexico City International Airport",
    "city": "Mexico City",
    "state": "Mexico City",
    "country": "Mexico",
    "countryCode": "MX",
    "region": "Central Mexico",
    "continent": "North America",
    "latitude": 19.4363,
    "longitude": -99.0721
  },
  {
    "code": "CUN",
    "icao": "MMUN",
    "name": "Cancún International Airport",
    "city": "Cancún",
    "state": "Quintana Roo",
    "country": "Mexico",
    "countryCode": "MX",
    "region": "Caribbean Coast",
    "continent": "North America",
    "latitude": 21.0365,
    "longitude": -86.877
  },
  {
    "code": "ANC",
    "icao": "PANC",
    "name": "Ted Stevens Anchorage International Airport",
    "city": "Anchorage",
    "state": "Alaska",
    "country": "United States",
    "countryCode": "US",
    "region": "Alaska",
    "continent": "North America",
    "latitude": 61.1743,
    "longitude": -149.9961
  },
  {
    "code": "ATL",
    "icao": "KATL",
    "name": "Hartsfield-Jackson Atlanta International Airport",
    "city": "Atlanta",
    "state": "Georgia",
    "country": "United States",
    "countryCode": "US",
    "region": "South East",
    "continent": "North America",
    "latitude": 33.6407,
    "longitude": -84.4277
  },
  {
    "code": "DEN",
    "icao": "KDEN",
    "name": "Denver International Airport",
    "city": "Denver",
    "state": "Colorado",
    "country": "United States",
    "countryCode": "US",
    "region": "Mountain",
    "continent": "North America",
    "latitude": 39.8561,
    "longitude": -104.6737
  },
  {
    "code": "YEG",
    "icao": "CYEG",
    "name": "Edmonton International Airport",
    "city": "Edmonton",
    "state": "Alberta",
    "country": "Canada",
    "countryCode": "CA",
    "region": "Alberta",
    "continent": "North America",
    "latitude": 53.3097,
    "longitude": -113.5797
  },
  {
    "code": "GRU",
    "icao": "SBGR",
    "name": "São Paulo/Guarulhos International Airport",
    "city": "São Paulo",
    "state": "São Paulo",
    "country": "Brazil",
    "countryCode": "BR",
    "region": "Southeast",
    "continent": "South America",
    "latitude": -23.4356,
    "longitude": -46.4731
  },
  {
    "code": "GIG",
    "icao": "SBGL",
    "name": "Rio de Janeiro/Galeão International Airport",
    "city": "Rio de Janeiro",
    "state": "Rio de Janeiro",
    "country": "Brazil",
    "countryCode": "BR",
    "region": "Southeast",
    "continent": "South America",
    "latitude": -22.8099,
    "longitude": -43.2505
  },
  {
    "code": "EZE",
    "icao": "SAEZ",
    "name": "Ministro Pistarini International Airport",
    "city": "Buenos Aires",
    "state": "Buenos Aires",
    "country": "Argentina",
    "countryCode": "AR",
    "region": "Buenos Aires",
    "continent": "South America",
    "latitude": -34.8222,
    "longitude": -58.5358
  },
  {
    "code": "SCL",
    "icao": "SCEL",
    "name": "Arturo Merino Benítez International Airport",
    "city": "Santiago",
    "state": "Santiago Metropolitan",
    "country": "Chile",
    "countryCode": "CL",
    "region": "Central Chile",
    "continent": "South America",
    "latitude": -33.393,
    "longitude": -70.7858
  },
  {
    "code": "BOG",
    "icao": "SKBO",
    "name": "El Dorado International Airport",
    "city": "Bogotá",
    "state": "Cundinamarca",
    "country": "Colombia",
    "countryCode": "CO",
    "region": "Andean",
    "continent": "South America",
    "latitude": 4.7016,
    "longitude": -74.1469
  },
  {
    "code": "LIM",
    "icao": "SPIM",
    "name": "Jorge Chávez International Airport",
    "city": "Lima",
    "state": "Lima",
    "country": "Peru",
    "countryCode": "PE",
    "region": "Coastal",
    "continent": "South America",
    "latitude": -12.0219,
    "longitude": -77.1143
  },
  {
    "code": "UIO",
    "icao": "SEQM",
    "name": "Mariscal Sucre International Airport",
    "city": "Quito",
    "state": "Pichincha",
    "country": "Ecuador",
    "countryCode": "EC",
    "region": "Andean",
    "continent": "South America",
    "latitude": -0.1292,
    "longitude": -78.3575
  },
  {
    "code": "LHR",
    "icao": "EGLL",
    "name": "London Heathrow Airport",
    "city": "London",
    "state": "England",
    "country": "United Kingdom",
    "countryCode": "GB",
    "region": "England",
    "continent": "Europe",
    "latitude": 51.47,
    "longitude": -0.4543
  },
  {
    "code": "CDG",
    "icao": "LFPG",
    "name": "Paris Charles de Gaulle Airport",
    "city": "Paris",
    "state": "Île-de-France",
    "country": "France",
    "countryCode": "FR",
    "region": "Île-de-France",
    "continent": "Europe",
    "latitude": 49.0097,
    "longitude": 2.5479
  },
  {
    "code": "FRA",
    "icao": "EDDF",
    "name": "Frankfurt Airport",
    "city": "Frankfurt",
    "state": "Hesse",
    "country": "Germany",
    "countryCode": "DE",
    "region": "Hesse",
    "continent": "Europe",
    "latitude": 50.0379,
    "longitude": 8.5622
  },
  {
    "code": "MAD",
    "icao": "LEMD",
    "name": "Adolfo Suárez Madrid–Barajas Airport",
    "city": "Madrid",
    "state": "Community of Madrid",
    "country": "Spain",
    "countryCode": "ES",
    "region": "Madrid",
    "continent": "Europe",
    "latitude": 40.4839,
    "longitude": -3.568
  },
  {
    "code": "BCN",
    "icao": "LEBL",
    "name": "Josep Tarradellas Barcelona-El Prat Airport",
    "city": "Barcelona",
    "state": "Catalonia",
    "country": "Spain",
    "countryCode": "ES",
    "region": "Catalonia",
    "continent": "Europe",
    "latitude": 41.2974,
    "longitude": 2.0785
  },
  {
    "code": "FCO",
    "icao": "LIRF",
    "name": "Rome Leonardo da Vinci Fiumicino Airport",
    "city": "Rome",
    "state": "Lazio",
    "country": "Italy",
    "countryCode": "IT",
    "region": "Lazio",
    "continent": "Europe",
    "latitude": 41.8003,
    "longitude": 12.2389
  },
  {
    "code": "AMS",
    "icao": "EHAM",
    "name": "Amsterdam Airport Schiphol",
    "city": "Amsterdam",
    "state": "North Holland",
    "country": "Netherlands",
    "countryCode": "NL",
    "region": "North Holland",
    "continent": "Europe",
    "latitude": 52.3105,
    "longitude": 4.7683
  },
  {
    "code": "ZRH",
    "icao": "LSZH",
    "name": "Zurich Airport",
    "city": "Zurich",
    "state": "Zurich",
    "country": "Switzerland",
    "countryCode": "CH",
    "region": "Zurich",
    "continent": "Europe",
    "latitude": 47.4582,
    "longitude": 8.5555
  },
  {
    "code": "IST",
    "icao": "LTFM",
    "name": "Istanbul Airport",
    "city": "Istanbul",
    "state": "Istanbul",
    "country": "Turkey",
    "countryCode": "TR",
    "region": "Marmara",
    "continent": "Europe",
    "latitude": 41.2753,
    "longitude": 28.7519
  },
  {
    "code": "PRG",
    "icao": "LKPR",
    "name": "Vaclav Havel Airport Prague",
    "city": "Prague",
    "state": "Prague",
    "country": "Czech Republic",
    "countryCode": "CZ",
    "region": "Central Bohemia",
    "continent": "Europe",
    "latitude": 50.1008,
    "longitude": 14.26
  },
  {
    "code": "SVO",
    "icao": "UUEE",
    "name": "Sheremetyevo International Airport",
    "city": "Moscow",
    "state": "Moscow",
    "country": "Russia",
    "countryCode": "RU",
    "region": "Central Russia",
    "continent": "Europe",
    "latitude": 55.9726,
    "longitude": 37.4146
  },
  {
    "code": "LED",
    "icao": "ULLI",
    "name": "Pulkovo Airport",
    "city": "Saint Petersburg",
    "state": "Saint Petersburg",
    "country": "Russia",
    "countryCode": "RU",
    "region": "Northwest",
    "continent": "Europe",
    "latitude": 59.8003,
    "longitude": 30.2625
  },
  {
    "code": "OSL",
    "icao": "ENGM",
    "name": "Oslo Gardermoen Airport",
    "city": "Oslo",
    "state": "Viken",
    "country": "Norway",
    "countryCode": "NO",
    "region": "East Norway",
    "continent": "Europe",
    "latitude": 60.1939,
    "longitude": 11.1004
  },
  {
    "code": "CPH",
    "icao": "EKCH",
    "name": "Copenhagen Airport",
    "city": "Copenhagen",
    "state": "Capital Region",
    "country": "Denmark",
    "countryCode": "DK",
    "region": "Zealand",
    "continent": "Europe",
    "latitude": 55.618,
    "longitude": 12.656
  },
  {
    "code": "ARN",
    "icao": "ESSA",
    "name": "Stockholm Arlanda Airport",
    "city": "Stockholm",
    "state": "Stockholm County",
    "country": "Sweden",
    "countryCode": "SE",
    "region": "Svealand",
    "continent": "Europe",
    "latitude": 59.6519,
    "longitude": 17.9186
  },
  {
    "code": "EDI",
    "icao": "EGPH",
    "name": "Edinburgh Airport",
    "city": "Edinburgh",
    "state": "Scotland",
    "country": "United Kingdom",
    "countryCode": "GB",
    "region": "Scotland",
    "continent": "Europe",
    "latitude": 55.95,
    "longitude": -3.3725
  },
  {
    "code": "DXB",
    "icao": "OMDB",
    "name": "Dubai International Airport",
    "city": "Dubai",
    "state": "Dubai",
    "country": "United Arab Emirates",
    "countryCode": "AE",
    "region": "Gulf",
    "continent": "Asia",
    "latitude": 25.2532,
    "longitude": 55.3657
  },
  {
    "code": "AUH",
    "icao": "OMAA",
    "name": "Zayed International Airport",
    "city": "Abu Dhabi",
    "state": "Abu Dhabi",
    "country": "United Arab Emirates",
    "countryCode": "AE",
    "region": "Gulf",
    "continent": "Asia",
    "latitude": 24.433,
    "longitude": 54.6511
  },
  {
    "code": "DOH",
    "icao": "OTHH",
    "name": "Hamad International Airport",
    "city": "Doha",
    "state": "Doha",
    "country": "Qatar",
    "countryCode": "QA",
    "region": "Gulf",
    "continent": "Asia",
    "latitude": 25.2731,
    "longitude": 51.6081
  },
  {
    "code": "RUH",
    "icao": "OERK",
    "name": "King Khalid International Airport",
    "city": "Riyadh",
    "state": "Riyadh",
    "country": "Saudi Arabia",
    "countryCode": "SA",
    "region": "Central",
    "continent": "Asia",
    "latitude": 24.9576,
    "longitude": 46.6988
  },
  {
    "code": "DEL",
    "icao": "VIDP",
    "name": "Indira Gandhi International Airport",
    "city": "New Delhi",
    "state": "Delhi",
    "country": "India",
    "countryCode": "IN",
    "region": "North India",
    "continent": "Asia",
    "latitude": 28.5562,
    "longitude": 77.1
  },
  {
    "code": "BOM",
    "icao": "VABB",
    "name": "Chhatrapati Shivaji Maharaj International Airport",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "countryCode": "IN",
    "region": "West India",
    "continent": "Asia",
    "latitude": 19.0896,
    "longitude": 72.8656
  },
  {
    "code": "BLR",
    "icao": "VOBL",
    "name": "Kempegowda International Airport",
    "city": "Bengaluru",
    "state": "Karnataka",
    "country": "India",
    "countryCode": "IN",
    "region": "South India",
    "continent": "Asia",
    "latitude": 13.1986,
    "longitude": 77.7066
  },
  {
    "code": "MAA",
    "icao": "VOMM",
    "name": "Chennai International Airport",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "country": "India",
    "countryCode": "IN",
    "region": "South India",
    "continent": "Asia",
    "latitude": 12.9941,
    "longitude": 80.1709
  },
  {
    "code": "SIN",
    "icao": "WSSS",
    "name": "Singapore Changi Airport",
    "city": "Singapore",
    "state": "Singapore",
    "country": "Singapore",
    "countryCode": "SG",
    "region": "Southeast Asia",
    "continent": "Asia",
    "latitude": 1.3644,
    "longitude": 103.9915
  },
  {
    "code": "BKK",
    "icao": "VTBS",
    "name": "Suvarnabhumi Airport",
    "city": "Bangkok",
    "state": "Bangkok",
    "country": "Thailand",
    "countryCode": "TH",
    "region": "Central",
    "continent": "Asia",
    "latitude": 13.69,
    "longitude": 100.7501
  },
  {
    "code": "KUL",
    "icao": "WMKK",
    "name": "Kuala Lumpur International Airport",
    "city": "Kuala Lumpur",
    "state": "Selangor",
    "country": "Malaysia",
    "countryCode": "MY",
    "region": "Peninsular Malaysia",
    "continent": "Asia",
    "latitude": 2.7456,
    "longitude": 101.7072
  },
  {
    "code": "CGK",
    "icao": "WIII",
    "name": "Soekarno–Hatta International Airport",
    "city": "Jakarta",
    "state": "Jakarta",
    "country": "Indonesia",
    "countryCode": "ID",
    "region": "Java",
    "continent": "Asia",
    "latitude": -6.1256,
    "longitude": 106.6558
  },
  {
    "code": "SGN",
    "icao": "VVTS",
    "name": "Tan Son Nhat International Airport",
    "city": "Ho Chi Minh City",
    "state": "Ho Chi Minh City",
    "country": "Vietnam",
    "countryCode": "VN",
    "region": "South",
    "continent": "Asia",
    "latitude": 10.8188,
    "longitude": 106.6519
  },
  {
    "code": "NRT",
    "icao": "RJAA",
    "name": "Narita International Airport",
    "city": "Tokyo",
    "state": "Chiba",
    "country": "Japan",
    "countryCode": "JP",
    "region": "Kanto",
    "continent": "Asia",
    "latitude": 35.772,
    "longitude": 140.3929
  },
  {
    "code": "HND",
    "icao": "RJTT",
    "name": "Tokyo Haneda Airport",
    "city": "Tokyo",
    "state": "Tokyo",
    "country": "Japan",
    "countryCode": "JP",
    "region": "Kanto",
    "continent": "Asia",
    "latitude": 35.5494,
    "longitude": 139.7798
  },
  {
    "code": "KIX",
    "icao": "RJBB",
    "name": "Kansai International Airport",
    "city": "Osaka",
    "state": "Osaka",
    "country": "Japan",
    "countryCode": "JP",
    "region": "Kinki",
    "continent": "Asia",
    "latitude": 34.4347,
    "longitude": 135.2441
  },
  {
    "code": "PEK",
    "icao": "ZBAA",
    "name": "Beijing Capital International Airport",
    "city": "Beijing",
    "state": "Beijing",
    "country": "China",
    "countryCode": "CN",
    "region": "North China",
    "continent": "Asia",
    "latitude": 40.0799,
    "longitude": 116.6031
  },
  {
    "code": "PVG",
    "icao": "ZSPD",
    "name": "Shanghai Pudong International Airport",
    "city": "Shanghai",
    "state": "Shanghai",
    "country": "China",
    "countryCode": "CN",
    "region": "East China",
    "continent": "Asia",
    "latitude": 31.1443,
    "longitude": 121.8083
  },
  {
    "code": "CAN",
    "icao": "ZGGG",
    "name": "Guangzhou Baiyun International Airport",
    "city": "Guangzhou",
    "state": "Guangdong",
    "country": "China",
    "countryCode": "CN",
    "region": "South China",
    "continent": "Asia",
    "latitude": 23.3924,
    "longitude": 113.2988
  },
  {
    "code": "HKG",
    "icao": "VHHH",
    "name": "Hong Kong International Airport",
    "city": "Hong Kong",
    "state": "Hong Kong",
    "country": "Hong Kong",
    "countryCode": "HK",
    "region": "South China",
    "continent": "Asia",
    "latitude": 22.308,
    "longitude": 113.9185
  },
  {
    "code": "ICN",
    "icao": "RKSI",
    "name": "Incheon International Airport",
    "city": "Seoul",
    "state": "Incheon",
    "country": "South Korea",
    "countryCode": "KR",
    "region": "Seoul Region",
    "continent": "Asia",
    "latitude": 37.4602,
    "longitude": 126.4407
  },
  {
    "code": "KHI",
    "icao": "OPKC",
    "name": "Jinnah International Airport",
    "city": "Karachi",
    "state": "Sindh",
    "country": "Pakistan",
    "countryCode": "PK",
    "region": "Sindh",
    "continent": "Asia",
    "latitude": 24.9065,
    "longitude": 67.1608
  },
  {
    "code": "MCT",
    "icao": "OOMS",
    "name": "Muscat International Airport",
    "city": "Muscat",
    "state": "Muscat",
    "country": "Oman",
    "countryCode": "OM",
    "region": "Muscat",
    "continent": "Asia",
    "latitude": 23.5933,
    "longitude": 58.2844
  },
  {
    "code": "MNL",
    "icao": "RPLL",
    "name": "Ninoy Aquino International Airport",
    "city": "Manila",
    "state": "Metro Manila",
    "country": "Philippines",
    "countryCode": "PH",
    "region": "Luzon",
    "continent": "Asia",
    "latitude": 14.5086,
    "longitude": 121.0194
  },
  {
    "code": "TPE",
    "icao": "RCTP",
    "name": "Taoyuan International Airport",
    "city": "Taipei",
    "state": "Taoyuan",
    "country": "Taiwan",
    "countryCode": "TW",
    "region": "Northern Taiwan",
    "continent": "Asia",
    "latitude": 25.0777,
    "longitude": 121.2328
  },
  {
    "code": "PUS",
    "icao": "RKPK",
    "name": "Gimhae International Airport",
    "city": "Busan",
    "state": "Busan",
    "country": "South Korea",
    "countryCode": "KR",
    "region": "Yeongnam",
    "continent": "Asia",
    "latitude": 35.1795,
    "longitude": 128.9382
  },
  {
    "code": "FUK",
    "icao": "RJFF",
    "name": "Fukuoka Airport",
    "city": "Fukuoka",
    "state": "Fukuoka",
    "country": "Japan",
    "countryCode": "JP",
    "region": "Kyushu",
    "continent": "Asia",
    "latitude": 33.5859,
    "longitude": 130.4507
  },
  {
    "code": "CAI",
    "icao": "HECA",
    "name": "Cairo International Airport",
    "city": "Cairo",
    "state": "Cairo",
    "country": "Egypt",
    "countryCode": "EG",
    "region": "Nile Delta",
    "continent": "Africa",
    "latitude": 30.1219,
    "longitude": 31.4056
  },
  {
    "code": "JNB",
    "icao": "FAOR",
    "name": "O. R. Tambo International Airport",
    "city": "Johannesburg",
    "state": "Gauteng",
    "country": "South Africa",
    "countryCode": "ZA",
    "region": "Gauteng",
    "continent": "Africa",
    "latitude": -26.1367,
    "longitude": 28.2411
  },
  {
    "code": "CPT",
    "icao": "FACT",
    "name": "Cape Town International Airport",
    "city": "Cape Town",
    "state": "Western Cape",
    "country": "South Africa",
    "countryCode": "ZA",
    "region": "Western Cape",
    "continent": "Africa",
    "latitude": -33.9715,
    "longitude": 18.6021
  },
  {
    "code": "NBO",
    "icao": "HKJK",
    "name": "Jomo Kenyatta International Airport",
    "city": "Nairobi",
    "state": "Nairobi County",
    "country": "Kenya",
    "countryCode": "KE",
    "region": "Central",
    "continent": "Africa",
    "latitude": -1.3192,
    "longitude": 36.9275
  },
  {
    "code": "CMN",
    "icao": "GMMN",
    "name": "Mohammed V International Airport",
    "city": "Casablanca",
    "state": "Casablanca-Settat",
    "country": "Morocco",
    "countryCode": "MA",
    "region": "North Atlantic",
    "continent": "Africa",
    "latitude": 33.3675,
    "longitude": -7.5899
  },
  {
    "code": "ADD",
    "icao": "HAAB",
    "name": "Bole International Airport",
    "city": "Addis Ababa",
    "state": "Addis Ababa",
    "country": "Ethiopia",
    "countryCode": "ET",
    "region": "Horn of Africa",
    "continent": "Africa",
    "latitude": 8.9778,
    "longitude": 38.7993
  },
  {
    "code": "ACC",
    "icao": "DGAA",
    "name": "Kotoka International Airport",
    "city": "Accra",
    "state": "Greater Accra",
    "country": "Ghana",
    "countryCode": "GH",
    "region": "West Africa",
    "continent": "Africa",
    "latitude": 5.6051,
    "longitude": -0.1667
  },
  {
    "code": "LOS",
    "icao": "DNMM",
    "name": "Murtala Muhammed International Airport",
    "city": "Lagos",
    "state": "Lagos State",
    "country": "Nigeria",
    "countryCode": "NG",
    "region": "West Africa",
    "continent": "Africa",
    "latitude": 6.5773,
    "longitude": 3.3211
  },
  {
    "code": "FIH",
    "icao": "FZAA",
    "name": "N'djili Airport",
    "city": "Kinshasa",
    "state": "Kinshasa",
    "country": "Democratic Republic of the Congo",
    "countryCode": "CD",
    "region": "Central Africa",
    "continent": "Africa",
    "latitude": -4.3857,
    "longitude": 15.4446
  },
  {
    "code": "DKR",
    "icao": "GOOY",
    "name": "Léopold Sédar Senghor International Airport",
    "city": "Dakar",
    "state": "Dakar",
    "country": "Senegal",
    "countryCode": "SN",
    "region": "West Africa",
    "continent": "Africa",
    "latitude": 14.7397,
    "longitude": -17.4902
  },
  {
    "code": "LUN",
    "icao": "FLKK",
    "name": "Kenneth Kaunda International Airport",
    "city": "Lusaka",
    "state": "Lusaka",
    "country": "Zambia",
    "countryCode": "ZM",
    "region": "Southern Africa",
    "continent": "Africa",
    "latitude": -15.3308,
    "longitude": 28.4526
  },
  {
    "code": "HRE",
    "icao": "FVHA",
    "name": "Robert Gabriel Mugabe International Airport",
    "city": "Harare",
    "state": "Harare",
    "country": "Zimbabwe",
    "countryCode": "ZW",
    "region": "Southern Africa",
    "continent": "Africa",
    "latitude": -17.9318,
    "longitude": 31.0928
  },
  {
    "code": "SYD",
    "icao": "YSSY",
    "name": "Sydney Kingsford Smith Airport",
    "city": "Sydney",
    "state": "New South Wales",
    "country": "Australia",
    "countryCode": "AU",
    "region": "New South Wales",
    "continent": "Oceania",
    "latitude": -33.9399,
    "longitude": 151.1753
  },
  {
    "code": "MEL",
    "icao": "YMML",
    "name": "Melbourne Airport",
    "city": "Melbourne",
    "state": "Victoria",
    "country": "Australia",
    "countryCode": "AU",
    "region": "Victoria",
    "continent": "Oceania",
    "latitude": -37.669,
    "longitude": 144.841
  },
  {
    "code": "AKL",
    "icao": "NZAA",
    "name": "Auckland Airport",
    "city": "Auckland",
    "state": "Auckland",
    "country": "New Zealand",
    "countryCode": "NZ",
    "region": "North Island",
    "continent": "Oceania",
    "latitude": -37.0082,
    "longitude": 174.785
  },
  {
    "code": "PER",
    "icao": "YPPH",
    "name": "Perth Airport",
    "city": "Perth",
    "state": "Western Australia",
    "country": "Australia",
    "countryCode": "AU",
    "region": "Western Australia",
    "continent": "Oceania",
    "latitude": -31.9403,
    "longitude": 115.9671
  },
  {
    "code": "ATH",
    "icao": "LGAV",
    "name": "Athens International Airport",
    "city": "Athens",
    "state": "Attica",
    "country": "Greece",
    "countryCode": "GR",
    "region": "Mediterranean",
    "continent": "Europe",
    "latitude": 37.9363,
    "longitude": 23.9444
  },
  {
    "code": "MLA",
    "icao": "LMML",
    "name": "Malta International Airport",
    "city": "Luqa",
    "state": "Southern Harbour",
    "country": "Malta",
    "countryCode": "MT",
    "region": "Mediterranean",
    "continent": "Europe",
    "latitude": 35.8574,
    "longitude": 14.4775
  },
  {
    "code": "LCA",
    "icao": "LCLK",
    "name": "Larnaca International Airport",
    "city": "Larnaca",
    "state": "Larnaca",
    "country": "Cyprus",
    "countryCode": "CY",
    "region": "Mediterranean",
    "continent": "Europe",
    "latitude": 34.8751,
    "longitude": 33.6248
  },
  {
    "code": "BOJ",
    "icao": "LBBG",
    "name": "Burgas Airport",
    "city": "Burgas",
    "state": "Burgas",
    "country": "Bulgaria",
    "countryCode": "BG",
    "region": "Black Sea",
    "continent": "Europe",
    "latitude": 42.5695,
    "longitude": 27.5152
  },
  {
    "code": "TBS",
    "icao": "UGTB",
    "name": "Tbilisi International Airport",
    "city": "Tbilisi",
    "state": "Tbilisi",
    "country": "Georgia",
    "countryCode": "GE",
    "region": "Caucasus",
    "continent": "Asia",
    "latitude": 41.6691,
    "longitude": 44.9547
  },
  {
    "code": "JED",
    "icao": "OEJN",
    "name": "King Abdulaziz International Airport",
    "city": "Jeddah",
    "state": "Mecca",
    "country": "Saudi Arabia",
    "countryCode": "SA",
    "region": "Red Sea",
    "continent": "Asia",
    "latitude": 21.6795,
    "longitude": 39.1565
  },
  {
    "code": "HRG",
    "icao": "HEGN",
    "name": "Hurghada International Airport",
    "city": "Hurghada",
    "state": "Red Sea",
    "country": "Egypt",
    "countryCode": "EG",
    "region": "Red Sea",
    "continent": "Africa",
    "latitude": 27.1783,
    "longitude": 33.7994
  },
  {
    "code": "SJU",
    "icao": "TJSJ",
    "name": "Luis Muñoz Marín International Airport",
    "city": "San Juan",
    "state": "Puerto Rico",
    "country": "United States",
    "countryCode": "US",
    "region": "Caribbean",
    "continent": "North America",
    "latitude": 18.4394,
    "longitude": -66.0018
  },
  {
    "code": "NAS",
    "icao": "MYNN",
    "name": "Lynden Pindling International Airport",
    "city": "Nassau",
    "state": "New Providence",
    "country": "Bahamas",
    "countryCode": "BS",
    "region": "Caribbean",
    "continent": "North America",
    "latitude": 25.0389,
    "longitude": -77.4662
  },
  {
    "code": "MBJ",
    "icao": "MKJS",
    "name": "Sangster International Airport",
    "city": "Montego Bay",
    "state": "St. James",
    "country": "Jamaica",
    "countryCode": "JM",
    "region": "Caribbean",
    "continent": "North America",
    "latitude": 18.5037,
    "longitude": -77.9133
  },
  {
    "code": "PUJ",
    "icao": "MDPC",
    "name": "Punta Cana International Airport",
    "city": "Punta Cana",
    "state": "La Altagracia",
    "country": "Dominican Republic",
    "countryCode": "DO",
    "region": "Caribbean",
    "continent": "North America",
    "latitude": 18.5673,
    "longitude": -68.3634
  }
];

const globalAirlines = [
  "Delta Air Lines",
  "American Airlines",
  "United Airlines",
  "Southwest Airlines",
  "Alaska Airlines",
  "JetBlue",
  "Spirit",
  "Frontier",
  "Emirates",
  "Singapore Airlines",
  "Qatar Airways",
  "British Airways",
  "Lufthansa",
  "Swiss International Air Lines",
  "Cathay Pacific",
  "Japan Airlines (JAL)",
  "All Nippon Airways (ANA)",
  "Etihad Airways",
  "Qantas Airways",
  "Korean Air",
  "KLM Royal Dutch Airlines",
  "Air France",
  "Turkish Airlines",
  "Air India",
  "Air Canada",
  "Air China",
  "China Eastern Airlines",
  "Aeroflot Russian Airlines",
  "IndiGo Airlines",
  "LATAM Airlines",
  "Iberia",
  "Air New Zealand",
  "Royal Air Maroc",
  "Hawaiian Airlines",
  "Fiji Airways",
  "Air Mauritius",
  "Icelandair",
  "TAP Air Portugal",
  "Copa Airlines",
  "Caribbean Airlines",
  "Ethiopian Airlines",
  "EgyptAir",
  "South African Airways",
  "Kenya Airways",
  "Gulf Air",
  "Oman Air",
  "Saudia",
  "Philippine Airlines",
  "EVA Air",
  "Air Tahiti Nui"
];

const countryLookup = new Map();
for (const airport of globalAirports) {
  if (!countryLookup.has(airport.country)) {
    countryLookup.set(airport.country, new Set());
  }
  countryLookup.get(airport.country).add(airport.city);
}

function normalizeQuery(value) {
  return String(value || '').trim().toLowerCase();
}

function searchAirports({ q, continent, country, state, city, code, icao, limit = 25 }) {
  const query = normalizeQuery(q || '');
  const results = globalAirports.filter((airport) => {
    if (continent && airport.continent !== continent) return false;
    if (country && airport.country.toLowerCase() !== normalizeQuery(country)) return false;
    if (state && airport.state && airport.state.toLowerCase() !== normalizeQuery(state)) return false;
    if (city && airport.city.toLowerCase() !== normalizeQuery(city)) return false;
    if (code && airport.code.toLowerCase() !== normalizeQuery(code)) return false;
    if (icao && airport.icao.toLowerCase() !== normalizeQuery(icao)) return false;

    if (!query) return true;

    const haystack = [
      airport.code,
      airport.icao,
      airport.name,
      airport.city,
      airport.state,
      airport.country,
      airport.region,
      airport.continent
    ].join(' ').toLowerCase();

    return haystack.includes(query);
  });

  return results.slice(0, limit);
}

function pickAirportByQuery(query) {
  const normalized = normalizeQuery(query);
  if (!normalized) return globalAirports[0];
  const matches = searchAirports({ q: normalized, limit: 10 });
  return matches[0] || globalAirports[0];
}

function getAirportsByContinent(continent) {
  return globalAirports.filter((airport) => airport.continent === continent);
}

function getRandomAirport() {
  return globalAirports[Math.floor(Math.random() * globalAirports.length)];
}

function getFlightType(originAirport, destinationAirport) {
  return originAirport.country === destinationAirport.country ? 'National' : 'International';
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomTime() {
  const hour = randomInt(5, 22);
  const mins = ['00', '15', '30', '45'][randomInt(0, 3)];
  return `${String(hour).padStart(2, '0')}:${mins}`;
}

function calculateDistanceKm(lat1, lon1, lat2, lon2) {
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
  const flightDuration = `${durationHours}h ${durationMins}m`;

  let depHour, depMin;
  if (customDepTime && typeof customDepTime === 'string' && customDepTime.includes(':')) {
    const clean = customDepTime.trim();
    const parts = clean.replace(/[^\d:]/g, '').split(':');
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

  const departureTime = `${String(depHour).padStart(2, '0')}:${String(depMin).padStart(2, '0')}`;
  const arrivalTime = `${String(arrHour).padStart(2, '0')}:${String(arrMin).padStart(2, '0')}`;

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
  const nationalPool = [];
  const internationalPool = [];

  for (let i = 0; i < globalAirports.length; i += 1) {
    for (let j = 0; j < globalAirports.length; j += 1) {
      if (i !== j) {
        if (globalAirports[i].country === globalAirports[j].country) {
          nationalPool.push([globalAirports[i], globalAirports[j]]);
        } else {
          internationalPool.push([globalAirports[i], globalAirports[j]]);
        }
      }
    }
  }

  const targetTotal = Math.max(count, 50);
  const targetNational = Math.min(nationalPool.length, Math.max(30, Math.round(targetTotal * 0.25)));
  const targetInternational = Math.min(internationalPool.length, targetTotal - targetNational);

  const selectedNational = nationalPool.sort(() => Math.random() - 0.5).slice(0, targetNational);
  const selectedInternational = internationalPool.sort(() => Math.random() - 0.5).slice(0, targetInternational);
  const shuffledRoutes = [...selectedNational, ...selectedInternational].sort(() => Math.random() - 0.5);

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
      flightNumber: `GB${(index + 1).toString().padStart(4, '0')}`,
      airline,
      origin: origin.code,
      originCity,
      originAirport: `${origin.name} (${origin.code})`,
      originCoordinates: { lat: origin.latitude, lng: origin.longitude },
      destination: destination.code,
      destinationCity,
      destinationAirport: `${destination.name} (${destination.code})`,
      destinationCoordinates: { lat: destination.latitude, lng: destination.longitude },
      date: departureDate,
      departureTime: timing.departureTime,
      arrivalTime: timing.arrivalTime,
      flightDuration: timing.flightDuration,
      totalCapacity: randomInt(170, 420),
      seatsAvailable: randomInt(50, 260),
      aircraftType: ['Airbus A320neo', 'Boeing 737 MAX 8', 'Boeing 787 Dreamliner', 'Airbus A350-900', 'Boeing 777-300ER'][index % 5],
      terminalGate: `Terminal ${randomInt(1, 8)}, Gate ${String(randomInt(1, 40)).padStart(2, '0')}`,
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
