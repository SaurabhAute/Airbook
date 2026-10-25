import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FlightMapModal from './FlightMapModal';
import './FlightCard.css';

const FlightCard = ({ flight }) => {
  const navigate = useNavigate();
  const [showMap, setShowMap] = useState(false);

  const handleBook = () => {
    navigate(`/book/${flight._id}`);
  };

  const originCity = flight.originCity || flight.origin;
  const destCity = flight.destinationCity || flight.destination;
  const originAirport = flight.originAirport || `${flight.origin} Airport`;
  const destAirport = flight.destinationAirport || `${flight.destination} Airport`;
  const duration = flight.flightDuration || 'Direct';
  const totalCapacity = flight.totalCapacity || 180;
  const aircraft = flight.aircraftType || 'Boeing 737';
  const gateInfo = flight.terminalGate || 'Terminal 1';

  return (
    <>
      <div className="card flight-card animate-fade-in">
        <div className="flight-header">
          <div className="airline-info">
            <span className="airline-name">✈️ {flight.airline}</span>
            <span className="flight-number">{flight.flightNumber}</span>
          </div>
          <div className="flight-badges">
            <span className={`flight-type ${flight.flightType?.toLowerCase()}`}>{flight.flightType}</span>
            <span className="flight-class">{flight.flightClass}</span>
          </div>
        </div>
        
        <div className="flight-details">
          <div className="flight-route">
            <div className="route-point">
              <span className="time">{flight.departureTime}</span>
              <span className="city-name">{originCity}</span>
              <span className="airport-full" title={originAirport}>{originAirport}</span>
            </div>

            <div className="route-duration">
              <span className="duration-badge">⏱️ {duration}</span>
              <div className="duration-line">
                <span className="line"></span>
                <span className="duration-icon">✈️</span>
                <span className="line"></span>
              </div>
              <span className="aircraft-tag">🛩️ {aircraft}</span>
            </div>

            <div className="route-point">
              <span className="time">{flight.arrivalTime}</span>
              <span className="city-name">{destCity}</span>
              <span className="airport-full" title={destAirport}>{destAirport}</span>
            </div>
          </div>

          <div className="flight-pricing">
            <div className="price">${flight.price}</div>
            <div className="seats">💺 {flight.seatsAvailable} of {totalCapacity} seats left</div>
            <div className="action-buttons">
              <button className="btn btn-secondary map-btn" onClick={() => setShowMap(true)}>
                🗺️ Live Map
              </button>
              <button className="btn btn-primary" onClick={handleBook}>Book Now</button>
            </div>
          </div>
        </div>

        <div className="flight-footer">
          <span className="gate-info">📍 {gateInfo}</span>
          <span className="direct-tag">Non-stop Flight</span>
        </div>
      </div>

      {showMap && <FlightMapModal flight={flight} onClose={() => setShowMap(false)} />}
    </>
  );
};

export default FlightCard;
