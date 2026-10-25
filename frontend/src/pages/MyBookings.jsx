import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/+$/, '');
import { AuthContext } from '../context/AuthContext';
import './MyBookings.css';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchBookings = async () => {
      try {
        const token = user?.token || JSON.parse(localStorage.getItem('user') || '{}')?.token;
        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };

        const res = await axios.get(`${API_BASE_URL}/api/bookings/mybookings`, config);
        setBookings(res.data);
      } catch (err) {
        setError('Failed to fetch your bookings');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user, navigate]);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this trip? This action cannot be undone.')) return;
    
    try {
      const token = user?.token || JSON.parse(localStorage.getItem('user') || '{}')?.token;
      await axios.patch(`${API_BASE_URL}/api/bookings/${bookingId}/cancel`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Refresh bookings
      const res = await axios.get(`${API_BASE_URL}/api/bookings/mybookings`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(res.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking');
    }
  };

  if (loading) return <div className="container mt-4">Loading your trips...</div>;
  if (error) return <div className="container mt-4 error-message">{error}</div>;

  return (
    <div className="container mt-4 animate-fade-in">
      <div className="page-header-flex" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="page-title">My Trips & Support</h1>
        <button className="btn btn-secondary" onClick={() => navigate('/support')}>
          Help & Support Hub
        </button>
      </div>
      
      {bookings.length === 0 ? (
        <div className="card no-bookings">
          <p>You haven't made any bookings yet.</p>
          <button className="btn btn-primary mt-4" onClick={() => navigate('/')}>
            Search for Flights
          </button>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => {
            if (!booking.flight) return null;
            return (
            <div key={booking._id} className="card booking-card">
              <div className="booking-header">
                <span className="booking-ref">Ref: {booking.bookingReference}</span>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  {booking.refundStatus && booking.refundStatus !== 'None' && (
                    <span className="refund-badge" style={{ backgroundColor: '#f59e0b', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
                      Refund: {booking.refundStatus}
                    </span>
                  )}
                  <span className={`booking-status ${booking.status.toLowerCase()}`}>
                    {booking.status}
                  </span>
                </div>
              </div>
              
              <div className="booking-body">
                <div className="booking-flight-info">
                  <div className="route">
                    <span className="city">{booking.flight.origin}</span>
                    <span className="arrow">➔</span>
                    <span className="city">{booking.flight.destination}</span>
                  </div>
                  <div className="flight-details">
                    <span>{booking.flight.airline}</span> • 
                    <span>{new Date(booking.flight.date).toLocaleDateString()}</span> • 
                    <span>{booking.flight.departureTime}</span>
                  </div>
                </div>
                
                <div className="booking-passenger-info">
                  <div className="label">Passengers</div>
                  <div className="value">{booking.passengers.length}</div>
                </div>
                
                <div className="booking-total">
                  <div className="label">Total Amount</div>
                  <div className="value">${booking.totalAmount}</div>
                </div>
              </div>
              
              <div className="passenger-list-dropdown" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <details>
                  <summary>View Passengers</summary>
                  <ul className="passenger-list">
                    {booking.passengers.map((p, i) => (
                      <li key={i}>{p.firstName} {p.lastName}</li>
                    ))}
                  </ul>
                </details>

                {booking.status === 'Confirmed' && (
                  <button 
                    className="btn btn-danger" 
                    onClick={() => handleCancelBooking(booking._id)}
                    style={{ padding: '6px 12px', fontSize: '13px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Cancel Trip & Refund
                  </button>
                )}
              </div>
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
