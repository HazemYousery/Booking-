import React, { useState } from 'react';
import { useAuth } from '../Auth/AuthContext';
import BookingForm from '../Booking/BookingForm';
import './DealDetailsModal.css';

const DealDetailsModal = ({ deal, isOpen, onClose, onBookNow, onSaveForLater }) => {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const { currentUser } = useAuth();

  if (!isOpen || !deal) return null;

  // Add default values for missing properties
  const dealWithDefaults = {
    badge: deal.badge || 'Special Deal',
    title: deal.title || 'Untitled Deal',
    subtitle: deal.subtitle || '',
    image: deal.image || '',
    description: deal.description || 'No description available.',
    features: Array.isArray(deal.features) ? deal.features : [],
    terms: Array.isArray(deal.terms) ? deal.terms : [],
    originalPrice: deal.originalPrice || 0,
    discountedPrice: deal.discountedPrice || 0,
    discount: deal.discount || 0
  };

// In DealDetailsModal.js, simplify the Book Now handler:
const handleBookClick = () => {
  if (onBookNow) {
    onBookNow(dealWithDefaults);
  }
};


  const handleBookingFormClose = () => {
    setShowBookingForm(false);
  };

  const handleBookingFormSubmit = (bookingData) => {
    if (onBookNow) {
      onBookNow({
        ...dealWithDefaults,
        ...bookingData
      });
    }
    setShowBookingForm(false);
    onClose(); // Also close the deal modal after booking
  };

  const handleSaveForLaterClick = () => {
    if (onSaveForLater) {
      onSaveForLater(dealWithDefaults);
      alert(`"${dealWithDefaults.title}" has been saved for later!`);
    }
  };

  return (
    <>
      {/* Deal Details Modal */}
      <div className="deal-modal-overlay" onClick={onClose}>
        <div className="deal-modal" onClick={(e) => e.stopPropagation()}>
          <button className="close-btn" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
          
          <div className="deal-modal-header">
            <div className="deal-badge">{dealWithDefaults.badge}</div>
            <h2>{dealWithDefaults.title}</h2>
            <p className="deal-subtitle">{dealWithDefaults.subtitle}</p>
          </div>
          
          <div className="deal-modal-content">
            <div className="deal-image">
              <img src={dealWithDefaults.image} alt={dealWithDefaults.title} />
            </div>
            
            <div className="deal-details">
              <h3>Deal Details</h3>
              <p>{dealWithDefaults.description}</p>
              
              <div className="deal-features">
                <h4>What's Included:</h4>
                <ul>
                  {dealWithDefaults.features.length > 0 ? (
                    dealWithDefaults.features.map((feature, index) => (
                      <li key={index}>
                        <i className="fas fa-check"></i> {feature}
                      </li>
                    ))
                  ) : (
                    <li>No features listed</li>
                  )}
                </ul>
              </div>
              
              <div className="deal-terms">
                <h4>Terms & Conditions:</h4>
                <ul>
                  {dealWithDefaults.terms.length > 0 ? (
                    dealWithDefaults.terms.map((term, index) => (
                      <li key={index}>{term}</li>
                    ))
                  ) : (
                    <li>No terms listed</li>
                  )}
                </ul>
              </div>
              
              <div className="deal-price">
                <span className="original-price">${dealWithDefaults.originalPrice}</span>
                <span className="discounted-price">${dealWithDefaults.discountedPrice}</span>
                <span className="discount-percent">{dealWithDefaults.discount}% OFF</span>
              </div>
              
          <div className="deal-actions">
<button className="btn btn-primary" onClick={handleBookClick}>
  Book Now
</button>

  <button className="btn btn-outline" onClick={handleSaveForLaterClick}>
    Save for Later
  </button>
</div>

            </div>
          </div>
        </div>
      </div>
      
      {/* Booking Form Modal - Rendered separately */}
{showBookingForm && (
  <BookingForm 
    destination={{
      title: dealWithDefaults.title,
      image: dealWithDefaults.image,
      price: dealWithDefaults.discountedPrice
    }}
    onClose={handleBookingFormClose}
    onSubmit={handleBookingFormSubmit}
  />
)}
    </>
  );
};

export default DealDetailsModal;