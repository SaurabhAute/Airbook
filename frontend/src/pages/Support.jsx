import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/+$/, '');
import { AuthContext } from '../context/AuthContext';
import './Support.css';

const Support = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // New ticket form state
  const [showForm, setShowForm] = useState(false);
  const [type, setType] = useState('Enquiry');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchTickets();
  }, [user, navigate]);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const token = user?.token || JSON.parse(localStorage.getItem('user') || '{}')?.token;
      const res = await axios.get(`${API_BASE_URL}/api/tickets`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTickets(res.data);
    } catch (err) {
      setError('Failed to fetch support tickets');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const token = user?.token || JSON.parse(localStorage.getItem('user') || '{}')?.token;
      await axios.post(`${API_BASE_URL}/api/tickets`, { type, subject, description }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setShowForm(false);
      setSubject('');
      setDescription('');
      fetchTickets();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit ticket');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="container mt-4">Loading Support Hub...</div>;
  if (error) return <div className="container mt-4 error-message">{error}</div>;

  return (
    <div className="container mt-4 animate-fade-in support-page">
      <div className="support-header">
        <h1>Help & Support Hub</h1>
        <p>Manage your custom trip requests, submit enquiries, or view your support history.</p>
      </div>

      <div className="support-actions">
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Support Ticket / Custom Trip'}
        </button>
      </div>

      {showForm && (
        <div className="card new-ticket-card animate-pop-in mt-4">
          <h3>Submit a Request</h3>
          <form onSubmit={handleCreateTicket}>
            <div className="form-group">
              <label>Request Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} required>
                <option value="Enquiry">General Enquiry</option>
                <option value="Custom Trip">Custom Trip Request</option>
                <option value="Complaint">Complaint / Issue</option>
              </select>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input 
                type="text" 
                value={subject} 
                onChange={(e) => setSubject(e.target.value)} 
                placeholder="Briefly describe what you need..."
                required 
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea 
                rows="5"
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                placeholder="Provide as much detail as possible..."
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>
      )}

      <div className="tickets-list mt-4">
        <h3>My Recent Tickets & Requests</h3>
        {tickets.length === 0 ? (
          <div className="card text-center" style={{ padding: '40px', color: '#64748b' }}>
            No support tickets found. You're all caught up!
          </div>
        ) : (
          tickets.map(ticket => (
            <div key={ticket._id} className="card ticket-card">
              <div className="ticket-header">
                <span className={`ticket-type type-${ticket.type.replace(/\s+/g, '-').toLowerCase()}`}>
                  {ticket.type}
                </span>
                <span className={`ticket-status status-${ticket.status.toLowerCase().replace(/\s+/g, '-')}`}>
                  {ticket.status}
                </span>
              </div>
              <h4 className="ticket-subject">{ticket.subject}</h4>
              <p className="ticket-date">Submitted on {new Date(ticket.createdAt).toLocaleDateString()}</p>
              
              <details className="ticket-details-dropdown">
                <summary>View Details & Responses</summary>
                <div className="ticket-details-content">
                  <div className="ticket-original-message">
                    <strong>Your Request:</strong>
                    <p>{ticket.description}</p>
                  </div>
                  
                  {ticket.responses && ticket.responses.length > 0 ? (
                    <div className="ticket-responses">
                      <h5>Thread:</h5>
                      {ticket.responses.map((res, idx) => (
                        <div key={idx} className={`ticket-response-bubble ${res.sender === 'Agent' ? 'agent' : 'user'}`}>
                          <strong>{res.sender}:</strong>
                          <p>{res.content}</p>
                          <small>{new Date(res.timestamp).toLocaleString()}</small>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="ticket-no-response">
                      <em>Our support team is reviewing your request. We will get back to you shortly.</em>
                    </div>
                  )}
                </div>
              </details>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Support;
