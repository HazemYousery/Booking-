import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DealDetailsModal from '../Deals/DealDetailsModal';
import './BookingSteps.css';
import { useBookingContext } from '../Booking/BookingContext';

const BookingSteps = ({ onDealClick, onBookNow, onSaveForLater }) => {
    const navigate = useNavigate();

  const [selectedDeal, setSelectedDeal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { saveDealForLater } = useBookingContext();

  const handleSaveForLater = (deal) => {
    const wasSaved = saveDealForLater(deal);
    if (wasSaved) {
      alert(`Saved for later: ${deal.title}`);
    } else {
      alert(`"${deal.title}" is already in your saved deals!`);
    }
  };

  // ✅ FIX: ADD YOUR DEALS ARRAY BACK WITH ACTUAL DATA
  const deals = [
    {
      id: 1,
      badge: "20% OFF",
      title: "Early Bird Special",
      subtitle: "Book early and save big!",
      description: "Plan ahead and enjoy significant savings on your dream vacation. This offer is perfect for travelers who like to plan their trips in advance.",
      image: "https://images.unsplash.com/photo-1533575770077-052fa2c609fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      originalPrice: 1299,
      discountedPrice: 1039,
      discount: 20,
      features: [
        "20% discount on selected destinations",
        "Flexible booking options",
        "Free cancellation up to 30 days before travel",
        "Priority customer support"
      ],
      terms: [
        "Must book at least 60 days in advance",
        "Valid for travel dates between January and December 2023",
        "Subject to availability",
        "Cannot be combined with other offers"
      ]
    },
    {
      id: 2,
      badge: "FREE NIGHT",
      title: "Stay 4 Nights, Pay for 3",
      subtitle: "Enjoy an extra night on us!",
      description: "Extend your vacation without extending your budget. Book a 4-night stay and we'll cover the cost of one night.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      originalPrice: 999,
      discountedPrice: 749,
      discount: 25,
      features: [
        "Complimentary night at participating hotels",
        "Room upgrade upon availability",
        "Welcome drink upon arrival",
        "Late checkout option"
      ],
      terms: [
        "Minimum 4-night stay required",
        "Valid at participating hotels only",
        "Advanced booking required",
        "Blackout dates may apply"
      ]
    },
    {
      id: 3,
      badge: "GROUP DEAL",
      title: "Group Discount",
      subtitle: "Travel together, save together!",
      description: "Planning a trip with friends or family? Our group discount makes it more affordable to create memories together.",
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      originalPrice: 899,
      discountedPrice: 719,
      discount: 20,
      features: [
        "Special rates for groups of 5 or more",
        "Dedicated group coordinator",
        "Customizable itinerary options",
        "Group photo session included"
      ],
      terms: [
        "Minimum 5 people required",
        "Must book together under one reservation",
        "Deposit required at time of booking",
        "Cancellation policies vary by group size"
      ]
    }
  ];
const handleBookNow = (deal) => {
  navigate('/bookings', { state: { deal } }); // ✅ Fixed path
  setIsModalOpen(false); // Close modal if open
};
  const handleViewDetails = (deal) => {
    setSelectedDeal(deal);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDeal(null);
  };

  return (
    <section className="container">
      <h2 className="section-title">Special Deals</h2>
      <div className="deals-content">
        <p>Check out our exclusive deals and discounts for your next adventure!</p>
        
        <div className="deals-grid">
          {deals.map(deal => (
            <div key={deal.id} className="deal-card">
              <div className="deal-badge">{deal.badge}</div>
              <h3>{deal.title}</h3>
              <p>{deal.subtitle}</p>
              <button 
                className="btn btn-outline" 
                onClick={() => handleViewDetails(deal)}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <h2 className="section-title">How It Works</h2>
      <div className="booking-steps">
        <div className="step active">
          <div className="step-icon">
            <i className="fas fa-search"></i>
          </div>
          <div>
            <h3>Search</h3>
            <p>Find your dream destination</p>
          </div>
        </div>
        <div className="step">
          <div className="step-icon">
            <i className="fas fa-calendar-check"></i>
          </div>
          <div>
            <h3>Book</h3>
            <p>Reserve your trip</p>
          </div>
        </div>
        <div className="step">
          <div className="step-icon">
            <i className="fas fa-plane"></i>
          </div>
          <div>
            <h3>Travel</h3>
            <p>Enjoy your journey</p>
          </div>
        </div>
      </div>

      <DealDetailsModal
        deal={selectedDeal}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onBookNow={handleBookNow}
        onSaveForLater={onSaveForLater || handleSaveForLater}
      />
    </section>
  );
};

export default BookingSteps;