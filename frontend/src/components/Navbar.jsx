import { useState, useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          ✈️ AirBook
        </Link>
        <button 
          className={`navbar-toggle ${menuOpen ? 'open' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          type="button"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
        <ul className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <li>
            <NavLink to="/national-flights" onClick={closeMenu} className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
              National Flights
            </NavLink>
          </li>
          <li>
            <NavLink to="/international-flights" onClick={closeMenu} className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
              International Flights
            </NavLink>
          </li>
          {user ? (
            <>
              <li><span className="welcome-text">Hi, {user.name}</span></li>
              <li>
                <NavLink to="/my-bookings" onClick={closeMenu} className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
                  My Trips & Support
                </NavLink>
              </li>
              <li><button onClick={handleLogout} className="btn btn-secondary">Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" onClick={closeMenu} className="nav-link">Login</Link></li>
              <li><Link to="/register" onClick={closeMenu} className="btn btn-primary">Sign Up</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
