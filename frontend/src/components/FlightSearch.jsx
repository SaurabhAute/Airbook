import { useState } from 'react';
import './FlightSearch.css';

const FlightSearch = ({ onSearch }) => {
  const minDepartureDate = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    date: '',
    travellers: 1,
    flightClass: 'Economy'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(formData);
  };

  return (
    <div className="flight-search-container animate-fade-in">
      <form onSubmit={handleSubmit} className="flight-search-form">
        <div className="search-grid">
          <div className="input-group">
            <label>From</label>
            <input 
              type="text" 
              name="origin" 
              placeholder="City or Airport (e.g. New York / JFK)" 
              value={formData.origin} 
              onChange={handleChange} 
            />
          </div>
          <div className="input-group">
            <label>To</label>
            <input 
              type="text" 
              name="destination" 
              placeholder="City or Airport (e.g. London / LHR)" 
              value={formData.destination} 
              onChange={handleChange} 
            />
          </div>
          <div className="input-group">
            <label>Departure Date</label>
            <input 
              type="date" 
              name="date" 
              min={minDepartureDate}
              max="2100-12-31"
              value={formData.date} 
              onChange={handleChange} 
            />
          </div>
          <div className="input-group">
            <label>Travellers</label>
            <input 
              type="number" 
              name="travellers" 
              min="1" 
              value={formData.travellers} 
              onChange={handleChange} 
            />
          </div>
          <div className="input-group">
            <label>Class</label>
            <select name="flightClass" value={formData.flightClass} onChange={handleChange}>
              <option value="Economy">Economy</option>
              <option value="Business">Business</option>
              <option value="First Class">First Class</option>
            </select>
          </div>
        </div>
        <button type="submit" className="btn btn-primary btn-block search-btn">Search Flights</button>
      </form>
    </div>
  );
};

export default FlightSearch;
