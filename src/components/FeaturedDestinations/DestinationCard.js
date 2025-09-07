// src/components/FeaturedDestinations/DestinationCard.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Auth/AuthContext';

const DestinationCard = ({ destination, onBookNow }) => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleBookClick = () => {
    if (!currentUser) {
      alert('Please sign in to book this destination');
      return;
    }
    // Navigate to booking page with destination data
    navigate('/bookings', { 
      state: { 
        deal: {
          ...destination,
          title: destination.name,
          discountedPrice: destination.price,
          originalPrice: destination.price * 1.2, // Add 20% as original price for discount display
          discount: 0 // No discount for regular destinations
        }
      } 
    });
  };

  return (
    <div className="destination-card">
      <div className="card-img">
        <img src={destination.image} alt={destination.name} />
      </div>
      <div className="card-content">
        <h3>{destination.name}</h3>
        <p>{destination.description}</p>
        <div className="card-meta">
          <div className="price">${destination.price}/person</div>
          <div className="rating">
            <i className="fas fa-star"></i> {destination.rating}
          </div>
        </div>
        <button className="btn btn-primary book-btn" onClick={handleBookClick}>
          Book Now
        </button>
      </div>
    </div>
  );
};

export default DestinationCard;