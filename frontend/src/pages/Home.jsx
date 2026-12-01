import { useState, useEffect } from 'react';
import axios from 'axios';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/+$/, '');
import FlightSearch from '../components/FlightSearch';
import FlightCard from '../components/FlightCard';
import GlobalFlightMap from '../components/GlobalFlightMap';
import './Home.css';

const Home = ({ category = 'All' }) => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const fetchFlights = async (searchParams = null) => {
    setLoading(true);
    setError('');
    try {
      const queryParams = new URLSearchParams();
      if (category !== 'All') {
        queryParams.append('flightType', category);
      }
      if (searchParams) {
        if (searchParams.origin) queryParams.append('origin', searchParams.origin);
        if (searchParams.destination) queryParams.append('destination', searchParams.destination);
        if (searchParams.date) queryParams.append('date', searchParams.date);
        if (searchParams.travellers) queryParams.append('travellers', searchParams.travellers);
        if (searchParams.flightClass) queryParams.append('flightClass', searchParams.flightClass);
        setHasSearched(true);
      } else {
        setHasSearched(false);
      }

      const res = await axios.get(`${API_BASE_URL}/api/flights?${queryParams.toString()}`);
      setFlights(res.data);
    } catch (err) {
      setError('Failed to fetch flights. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlights(null);
  }, [category]);

  const getHeroTitle = () => {
    if (category === 'National') return 'National Flights';
    if (category === 'International') return 'International Flights';
    return 'Discover Your Next Adventure';
  };

  const getHeroSubtitle = () => {
    if (category === 'National') return 'Explore domestic destinations across the country with comfort & ease.';
    if (category === 'International') return 'Fly across the globe to your favorite worldwide destinations.';
    return 'Book flights to anywhere in the world with ease and comfort.';
  };

  const filteredFlights = category === 'All' 
    ? flights 
    : flights.filter(f => f.flightType === category);

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="container hero-content">
          <h1 className="hero-title animate-fade-in">{getHeroTitle()}</h1>
          <p className="hero-subtitle animate-fade-in">{getHeroSubtitle()}</p>
        </div>
      </div>

      <div className="container search-section">
        <FlightSearch key={category} onSearch={fetchFlights} />
      </div>

      <div className="container flights-section">
        {!loading && !error && flights.length > 0 && (
          <GlobalFlightMap flights={filteredFlights.length > 0 ? filteredFlights : flights} />
        )}

        <h2 className="section-title">
          {hasSearched 
            ? `${category !== 'All' ? category + ' ' : ''}Search Results` 
            : `${category !== 'All' ? category + ' Flights' : 'Available Flights'}`}
        </h2>
        
        {loading && <div className="loading">Searching flights...</div>}
        {error && <div className="error-message">{error}</div>}
        
        {!loading && !error && filteredFlights.length === 0 && (
          <div className="no-flights">
            <p>No {category !== 'All' ? category.toLowerCase() : ''} flights found matching your criteria.</p>
            <button className="btn btn-secondary mt-1" onClick={() => {
              setHasSearched(false);
              fetchFlights();
            }}>Show All {category !== 'All' ? category : ''} Flights</button>
          </div>
        )}

        {!loading && !error && filteredFlights.length > 0 && (
          category !== 'All' || hasSearched ? (
            <div className="flights-list">
              {filteredFlights.map(flight => (
                <FlightCard key={flight._id} flight={flight} />
              ))}
            </div>
          ) : (
            <div className="flight-categories">
              <div id="national-flights" className="category-section">
                <h3 className="category-title">National Flights</h3>
                <div className="flights-list">
                  {flights.filter(f => f.flightType === 'National').map(flight => (
                    <FlightCard key={flight._id} flight={flight} />
                  ))}
                  {flights.filter(f => f.flightType === 'National').length === 0 && <p>No national flights available.</p>}
                </div>
              </div>
              
              <div id="international-flights" className="category-section mt-4">
                <h3 className="category-title">International Flights</h3>
                <div className="flights-list">
                  {flights.filter(f => f.flightType === 'International').map(flight => (
                    <FlightCard key={flight._id} flight={flight} />
                  ))}
                  {flights.filter(f => f.flightType === 'International').length === 0 && <p>No international flights available.</p>}
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Home;
