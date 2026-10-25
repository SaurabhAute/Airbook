import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/+$/, '');
import { AuthContext } from '../context/AuthContext';
import TravelInsurance from '../components/TravelInsurance';
import VisaRequirements from '../components/VisaRequirements';
import './Booking.css';

const Booking = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [passengers, setPassengers] = useState([
    { firstName: '', lastName: '', passportNumber: '' }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [upiId, setUpiId] = useState('saurabh@upi');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [ticketHTML, setTicketHTML] = useState(null);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [insuranceData, setInsuranceData] = useState(null);

  const getInsuranceCost = () => {
    return insuranceData ? insuranceData.totalPremium : 0;
  };

  const getFlightPrice = () => {
    if (!flight) return 0;
    return flight.price;
  };

  const getTotalAmount = () => {
    if (!flight) return 0;
    return getFlightPrice() * passengers.length + getInsuranceCost();
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchFlight = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/flights/${flightId}`);
        setFlight(res.data);
      } catch (err) {
        setError('Failed to fetch flight details');
      } finally {
        setLoading(false);
      }
    };
    fetchFlight();
  }, [flightId, user, navigate]);

  const handlePassengerChange = (index, e) => {
    const newPassengers = [...passengers];
    newPassengers[index][e.target.name] = e.target.value;
    setPassengers(newPassengers);
  };

  const addPassenger = () => {
    setPassengers([...passengers, { firstName: '', lastName: '', passportNumber: '' }]);
  };

  const removePassenger = (index) => {
    if (passengers.length > 1) {
      const newPassengers = passengers.filter((_, i) => i !== index);
      setPassengers(newPassengers);
    }
  };

  const getPaymentMethodName = () => {
    if (paymentMethod === 'card') return 'Visa / Mastercard / Amex';
    if (paymentMethod === 'upi') return `UPI (${upiId})`;
    if (paymentMethod === 'razorpay') return `Razorpay - NetBanking (${selectedBank})`;
    if (paymentMethod === 'paypal') return 'PayPal / Google Pay';
    return 'Visa / Mastercard';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Frontend Validation
    for (let i = 0; i < passengers.length; i++) {
      if (!passengers[i].firstName.trim() || !passengers[i].lastName.trim()) {
        setError(`Please enter First Name and Last Name for Passenger ${i + 1}`);
        return;
      }
    }

    setIsSubmitting(true);
    setError('');

    try {
      const token = user?.token || JSON.parse(localStorage.getItem('user') || '{}')?.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const bookingData = {
        flightId,
        passengers,
        totalAmount: getTotalAmount(),
        paymentMethod: getPaymentMethodName(),
        insurance: insuranceData ? {
          planName: insuranceData.planName,
          tier: insuranceData.tier,
          travelType: insuranceData.travelType,
          premiumPerPerson: insuranceData.premiumPerPerson,
          totalPremium: insuranceData.totalPremium,
        } : null
      };

      const res = await axios.post(`${API_BASE_URL}/api/bookings`, bookingData, config);
      setBookingRef(res.data.bookingReference);
      setTicketHTML(res.data.ticketHTML);
      setBookingSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to complete booking');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="container mt-4">Loading flight details...</div>;
  if (!flight && error) return <div className="container mt-4 error-message">{error}</div>;
  if (!flight) return <div className="container mt-4">Flight not found</div>;

  if (bookingSuccess) {
    return (
      <div className="container mt-4">
        <div className="card success-card animate-fade-in">
          <div className="success-icon">✅</div>
          <h2>Booking Confirmed & Paid!</h2>
          <p>Your payment via <strong>{getPaymentMethodName()}</strong> was successful.</p>
          
          <div className="email-sent-badge">
            📧 Confirmation E-Ticket Sent to <strong>{user?.email}</strong>
          </div>

          <div className="booking-ref-box">
            <span>Booking Reference (PNR):</span>
            <strong>{bookingRef}</strong>
          </div>

          <div className="confirmation-actions">
            <button className="btn btn-secondary" onClick={() => setShowTicketModal(true)}>
              📄 View E-Ticket / Email Preview
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/my-bookings')}>
              View My Bookings
            </button>
          </div>
        </div>

        {/* E-Ticket Preview Modal */}
        {showTicketModal && (
          <div className="ticket-modal-overlay" onClick={() => setShowTicketModal(false)}>
            <div className="ticket-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="ticket-modal-header">
                <h3>📄 E-Ticket Email Preview</h3>
                <button className="close-btn" onClick={() => setShowTicketModal(false)}>✕</button>
              </div>
              <div className="ticket-modal-body">
                <iframe 
                  title="E-Ticket Preview" 
                  srcDoc={ticketHTML} 
                  className="ticket-iframe"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="container booking-page mt-4 animate-fade-in">
      <h1 className="page-title">Complete Your Booking</h1>
      
      {error && <div className="error-message mb-4" style={{ padding: '1rem', borderRadius: '8px', background: '#ffebee', color: '#c62828', border: '1px solid #ffcdd2', textAlign: 'center' }}>{error}</div>}
      
      <div className="booking-grid">
        <div className="booking-form-section">
          <div className="card">
            <h2>1. Passenger Details</h2>
            <form onSubmit={handleSubmit}>
              {passengers.map((passenger, index) => (
                <div key={index} className="passenger-form-group">
                  <div className="passenger-header">
                    <h4>Passenger {index + 1}</h4>
                    {passengers.length > 1 && (
                      <button type="button" className="btn-remove" onClick={() => removePassenger(index)}>
                        Remove
                      </button>
                    )}
                  </div>
                  
                  <div className="passenger-inputs">
                    <div className="input-group">
                      <label className="flex-label">First Name <span className="req-badge">Required</span></label>
                      <input 
                        type="text" 
                        name="firstName" 
                        value={passenger.firstName}
                        onChange={(e) => handlePassengerChange(index, e)}
                        required 
                        placeholder="e.g. John"
                      />
                    </div>
                    <div className="input-group">
                      <label className="flex-label">Last Name <span className="req-badge">Required</span></label>
                      <input 
                        type="text" 
                        name="lastName" 
                        value={passenger.lastName}
                        onChange={(e) => handlePassengerChange(index, e)}
                        required 
                        placeholder="e.g. Doe"
                      />
                    </div>
                    <div className="input-group">
                      <label className="flex-label">Passport Number <span className="opt-badge">Optional</span></label>
                      <input 
                        type="text" 
                        name="passportNumber" 
                        value={passenger.passportNumber}
                        onChange={(e) => handlePassengerChange(index, e)}
                        placeholder="A1234567"
                      />
                    </div>
                  </div>
                </div>
              ))}
              
              <button type="button" className="btn btn-add-passenger mt-1 mb-4" onClick={addPassenger}>
                + Add Another Passenger
              </button>
              
              <hr className="divider" />

              {/* ── Step 2: Travel Insurance ── */}
              <TravelInsurance
                flightType={flight.flightType}
                passengerCount={passengers.length}
                onInsuranceChange={setInsuranceData}
              />

              <hr className="divider" />
              
              <h2>3. Select Worldwide Payment Method</h2>
              <div className="payment-options-grid">
                <div 
                  className={`payment-option-card ${paymentMethod === 'card' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <div className="option-icon">💳</div>
                  <div className="option-title">Visa / Mastercard</div>
                  <div className="option-sub">Credit or Debit Cards</div>
                </div>

                <div 
                  className={`payment-option-card ${paymentMethod === 'upi' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('upi')}
                >
                  <div className="option-icon">📱</div>
                  <div className="option-title">UPI / QR Code</div>
                  <div className="option-sub">GPay, PhonePe, Paytm</div>
                </div>

                <div 
                  className={`payment-option-card ${paymentMethod === 'razorpay' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('razorpay')}
                >
                  <div className="option-icon">🏦</div>
                  <div className="option-title">Razorpay</div>
                  <div className="option-sub">NetBanking & Instant Pay</div>
                </div>

                <div 
                  className={`payment-option-card ${paymentMethod === 'paypal' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('paypal')}
                >
                  <div className="option-icon">🌐</div>
                  <div className="option-title">PayPal / Wallet</div>
                  <div className="option-sub">Apple Pay, Google Pay</div>
                </div>
              </div>

              {/* Dynamic Payment Details Inputs */}
              <div className="payment-details-box mt-3">
                {paymentMethod === 'card' && (
                  <div className="card-fields">
                    <div className="input-group">
                      <label>Card Number</label>
                      <input type="text" placeholder="4111 2222 3333 4444" defaultValue="4111 2222 3333 4444" required />
                    </div>
                    <div className="input-row-2">
                      <div className="input-group">
                        <label>Expiry Date</label>
                        <input type="text" placeholder="MM/YY" defaultValue="12/28" required />
                      </div>
                      <div className="input-group">
                        <label>CVV / CVC</label>
                        <input type="password" placeholder="123" defaultValue="888" required />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="upi-fields">
                    <div className="input-group">
                      <label>Enter Virtual Payment Address (VPA / UPI ID)</label>
                      <input 
                        type="text" 
                        value={upiId} 
                        onChange={(e) => setUpiId(e.target.value)} 
                        placeholder="username@upi" 
                        required 
                      />
                    </div>
                    <div className="qr-code-box">
                      <div className="qr-header-title">📲 Scan QR Code with any UPI App</div>
                      <div className="qr-image-wrapper">
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=airbook@upi&pn=AirBook%20Airlines&am=${getFlightPrice() * passengers.length}&cu=USD&tn=Flight-${flight.flightNumber}`)}`} 
                          alt="UPI Payment QR Code" 
                          className="qr-code-image"
                        />
                      </div>
                      <div className="qr-merchant-info">
                        <div><strong>Merchant:</strong> AirBook Airlines Inc.</div>
                        <div><strong>Amount to Pay:</strong> <span className="qr-amount">${getFlightPrice() * passengers.length}</span></div>
                        <div className="qr-subtext">Scan with GPay, PhonePe, Paytm, BHIM, or any Banking App</div>
                      </div>

                      <button 
                        type="button" 
                        className="btn btn-secondary btn-block mt-3 scan-simulate-btn"
                        onClick={(e) => handleSubmit(e)}
                      >
                        ⚡ Simulated Scan & Complete Payment
                      </button>
                    </div>
                  </div>
                )}

                {paymentMethod === 'razorpay' && (
                  <div className="razorpay-fields">
                    <div className="input-group">
                      <label>Select NetBanking Bank (via Razorpay)</label>
                      <select value={selectedBank} onChange={(e) => setSelectedBank(e.target.value)}>
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="State Bank of India">State Bank of India (SBI)</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Chase Bank">Chase Bank (US)</option>
                        <option value="HSBC Bank">HSBC Bank (Global)</option>
                        <option value="Citibank">Citibank</option>
                      </select>
                    </div>
                    <div className="razorpay-badge">⚡ Instant 100% Secure Razorpay Checkout</div>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="paypal-fields">
                    <div className="paypal-info-box">
                      <span className="paypal-logo">🅿️ PayPal Express Checkout</span>
                      <p>Authorizing fast 1-click checkout for <strong>{user?.name}</strong></p>
                    </div>
                  </div>
                )}
              </div>
              
              <button type="submit" className="btn btn-primary btn-block mt-4 checkout-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? '⌛ Processing Payment...' : `Continue to Payment → ($${getTotalAmount()})`}
              </button>
            </form>
          </div>
        </div>
        
        <div className="booking-summary-section">
          <div className="card summary-card">
            <h2>Flight Summary</h2>
            <div className="summary-flight-info">
              <div>
                <div className="airline">{flight.airline}</div>
                <div className="flight-number-tag">{flight.flightNumber} • {flight.aircraftType || 'Boeing 737'}</div>
              </div>
              <div className="flight-class badge">{flight.flightClass}</div>
            </div>
            
            <div className="summary-route-timeline">
              <div className="timeline-leg">
                <div className="timeline-time">{flight.departureTime}</div>
                <div className="timeline-point">
                  <div className="node"></div>
                  <div className="line"></div>
                </div>
                <div className="timeline-details">
                  <div className="city">{flight.originCity || flight.origin} <span className="code">({flight.origin})</span></div>
                  <div className="airport">{flight.originAirport || flight.origin}</div>
                </div>
              </div>
              
              <div className="timeline-duration-indicator">
                <div className="duration-pill">⏱️ {flight.flightDuration || 'Direct'}</div>
              </div>
              
              <div className="timeline-leg">
                <div className="timeline-time">{flight.arrivalTime}</div>
                <div className="timeline-point dest">
                  <div className="node"></div>
                </div>
                <div className="timeline-details">
                  <div className="city">{flight.destinationCity || flight.destination} <span className="code">({flight.destination})</span></div>
                  <div className="airport">{flight.destinationAirport || flight.destination}</div>
                </div>
              </div>
            </div>
            
            <div className="summary-meta">
              <div>📅 <strong>Date:</strong> {new Date(flight.date).toLocaleDateString()}</div>
              <div>📍 <strong>Terminal/Gate:</strong> {flight.terminalGate || 'Terminal 1'}</div>
            </div>
            
            <hr className="divider" />
            
            <h2>Price Details</h2>
            <div className="price-row">
              <span>{passengers.length}x Passenger(s)</span>
              <span>${getFlightPrice() * passengers.length}</span>
            </div>
            {insuranceData && (
              <div className="price-row">
                <span>🛡️ {insuranceData.planName} Insurance ({insuranceData.travelType})</span>
                <span>${insuranceData.totalPremium}</span>
              </div>
            )}
            <div className="price-row total">
              <span>Total Amount</span>
              <span>${getTotalAmount()}</span>
            </div>
          </div>
        </div>
        
        <div className="visa-requirements-section">
          <VisaRequirements destinationCity={flight.destinationCity || flight.destination} flightType={flight.flightType} />
        </div>
      </div>
    </div>
  );
};

export default Booking;
