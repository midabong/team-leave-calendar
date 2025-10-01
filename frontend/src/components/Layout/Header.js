import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Don't show header on auth pages
  if (!user && (location.pathname === '/login' || location.pathname === '/register')) {
    return null;
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/dashboard" className="logo" onClick={closeMobileMenu}>
            Team Leave Calendar
          </Link>

          {user && (
            <>
              <button
                className="mobile-menu-toggle"
                onClick={toggleMobileMenu}
                aria-label="Toggle mobile menu"
                aria-expanded={mobileMenuOpen}
              >
                ☰
              </button>

              <nav className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
                <Link
                  to="/dashboard"
                  className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Dashboard
                </Link>
                <Link
                  to="/calendar"
                  className={`nav-link ${location.pathname === '/calendar' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Calendar
                </Link>
                <Link
                  to="/apply-leave"
                  className={`nav-link ${location.pathname === '/apply-leave' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Apply Leave
                </Link>
                <Link
                  to="/sick-leave-game"
                  className={`nav-link nav-link-special ${location.pathname === '/sick-leave-game' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  <span className="nav-icon">🎮</span>
                  <span className="nav-text">Sick Leave</span>
                </Link>
                <Link
                  to="/analytics"
                  className={`nav-link ${location.pathname === '/analytics' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Analytics
                </Link>
              </nav>

              <div className="user-menu">
                <span className="user-info">
                  Welcome, {user.firstName}
                  {user.team && <span className="user-team">({user.team})</span>}
                </span>
                <button
                  className="logout-btn"
                  onClick={handleLogout}
                  aria-label="Logout"
                >
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;