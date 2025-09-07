// src/components/Header/Header.js
import React, { useState } from 'react';
import { useAuth } from '../Auth/AuthContext';
import AuthModal from '../Auth/AuthModal';
import { useBookingContext } from '../Booking/BookingContext';
import './Header.css';

const Header = ({ 
  scrollToSection, 
  homeRef, 
  destinationsRef, 
  attractionsRef, 
  dealsRef, 
  aboutRef, 
  contactRef,
  navigateTo
}) => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  
  const { savedDeals, bookings } = useBookingContext(); 

  const handleAuthClick = () => {
    setAuthModalOpen(true);
  };

  const handleLogout = () => {
    logout();
  };

  // Change the handleNavClick function to no longer need a preventDefault
  const handleNavClick = (ref) => {
    scrollToSection(ref);
  };

  return (
    <>
      <header>
        <div className="container">
          <div className="navbar">
            {/* The logo is still a link to the home section, so a tag is fine */}
            <a href="#" className="logo" onClick={(e) => handleNavClick(homeRef, e)}>
              <i className="fas fa-globe-americas"></i>
              Voyago
            </a>
            <div className="nav-links">
              {/* These are now buttons, which is semantically correct for an action */}
              <button onClick={() => handleNavClick(homeRef)}>Home</button>
              <button onClick={() => handleNavClick(destinationsRef)}>Destinations</button>
              <button onClick={() => handleNavClick(attractionsRef)}>Attractions</button>
              <button onClick={() => handleNavClick(dealsRef)}>Deals</button>
              <button onClick={() => handleNavClick(aboutRef)}>About</button>
              <button onClick={() => handleNavClick(contactRef)}>Contact</button>
            </div>
            <div className="auth-buttons">
              {currentUser ? (
                <>
                  <span className="welcome">Welcome, {currentUser.name}</span>
                  <button className="btn btn-outline" onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button className="btn btn-outline" onClick={handleAuthClick}>
                    Sign In
                  </button>
                  <button className="btn btn-primary" onClick={handleAuthClick}>
                    Sign Up
                  </button>
                </>
              )}
              {/* Navigate to the saved-deals page */}
              <button 
                onClick={() => navigateTo('saved-deals')} 
                style={{ 
                  position: 'fixed', 
                  top: '10px', 
                  right: '100px', 
                  zIndex: 1000, 
                  padding: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <i className="fas fa-bookmark"></i>
                <span>Saved Deals ({savedDeals.length})</span>
              </button>

              {/* Navigate to the bookings page */}
              <button 
                onClick={() => navigateTo('bookings')}
                style={{ 
                  position: 'fixed', 
                  top: '50px', 
                  right: '100px', 
                  zIndex: 1000, 
                  padding: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <i className="fas fa-plane"></i>
                <span>My Bookings ({bookings.length})</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
      />
    </>
  );
};

export default Header;