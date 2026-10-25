import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
import Support from './pages/Support';

import LiveChat from './components/LiveChat';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home category="All" />} />
              <Route path="/national-flights" element={<Home category="National" />} />
              <Route path="/international-flights" element={<Home category="International" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/book/:flightId" element={<Booking />} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/support" element={<Support />} />
            </Routes>
          </main>
          <LiveChat />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
