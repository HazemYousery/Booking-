// src/pages/SavedDeals.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookingContext } from '../Booking/BookingContext';
import './SavedDealsPage.css';

const SavedDealsPage = () => {
  const { savedDeals, removeSavedDeal } = useBookingContext();
  const navigate = useNavigate();

  const handleBookNow = (deal) => {
    navigate('/bookings', { state: { deal } });
    removeSavedDeal(deal.id)
  };

  // If no saved deals
  if (savedDeals.length === 0) {
    return (
      <div className="saved-page">
        <div className="container">
          <h1>Saved Deals</h1>
          <div className="no-items">
            <p>You haven't saved any deals yet.</p>
            <p>Start browsing our deals and click "Save for Later" to add them here.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="saved-page">
      <div className="container">
        <h1>Saved Deals ({savedDeals.length})</h1>
        <div className="deals-grid">
          {savedDeals.map(deal => (
            <div key={deal.id} className="deal-card">
              <div className="deal-image">
                <img src={deal.image || '/default-deal.jpg'} alt={deal.title} />
              </div>
              <div className="deal-content">
                <h3>{deal.title}</h3>
                <p className="deal-location">{deal.location}</p>
                <p className="deal-description">{deal.description}</p>
                <div className="deal-price">${deal.price}</div>
                <div className="deal-actions">
                  <button 
                    className="btn-primary" 
                    onClick={() => handleBookNow(deal)}
                  >
                    Book Now
                  </button>
                  <button 
                    className="btn-remove"
                    onClick={() => removeSavedDeal(deal.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SavedDealsPage;