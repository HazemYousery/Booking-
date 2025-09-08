import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../Auth/AuthContext';
import { useBookingContext } from './BookingContext';
import './BookingsPage.css';

const BookingsPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { addBooking, bookings, cancelBooking } = useBookingContext(); // Added cancelBooking
  const deal = state?.deal;

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: currentUser?.email || '',
    phone: '',
    departureDate: '',
    returnDate: '',
    travelers: 1,
    specialRequests: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Create booking object with proper ID structure
    const bookingData = {
      id: `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`, // Unique ID
      deal: {
        ...deal,
        id: deal.id || `deal_${Date.now()}` // Ensure deal has an ID
      },
      customerInfo: formData,
      bookingDate: new Date().toISOString(),
      status: 'confirmed',
      totalPrice: deal ? (deal.discountedPrice || deal.price || 0) * formData.travelers : 0
    };

    console.log('Adding booking:', bookingData); // Debug log
    
    // Add to context
    addBooking(bookingData);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Booking confirmed! Check your email for details.');
      navigate('/bookings');
    }, 2000);
  };

  // Handle cancel booking
  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
      alert('Booking has been cancelled successfully.');
    }
  };

  // Navigation between steps
  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  // If no deal but we have existing bookings, show the bookings list
  if (!deal && bookings.length > 0) {
    return (
      <div className="booking-page-container">
        <div className="booking-header">
          <button onClick={() => navigate('/')} className="back-btn">
            <i className="fas fa-arrow-left"></i> Back to Home
          </button>
          <h1>My Bookings</h1>
        </div>
        
        <div className="existing-bookings">
          <h2>Your Existing Bookings</h2>
          <div className="bookings-list">
            {bookings.map(booking => (
              <div key={booking.id} className="booking-item">
                <div className="booking-image">
                  <img src={booking.deal.image} alt={booking.deal.title} />
                </div>
                <div className="booking-details">
                  <h3>{booking.deal.title}</h3>
                  <p><strong>Status:</strong> <span className={`status-${booking.status}`}>{booking.status}</span></p>
                  <p><strong>Booked on:</strong> {new Date(booking.bookingDate).toLocaleDateString()}</p>
                  <p><strong>Total:</strong> ${booking.totalPrice}</p>
                  <p><strong>Travelers:</strong> {booking.customerInfo.travelers}</p>
                  {booking.status === 'confirmed' && (
                    <button 
                      onClick={() => handleCancelBooking(booking.id)}
                      className="btn btn-cancel"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Book Another Trip
          </button>
        </div>
      </div>
    );
  }

  // If no deal and no bookings
  if (!deal) {
    return (
      <div className="booking-page-container">
        <div className="booking-error">
          <h2>No Deal Selected</h2>
          <p>Please select a deal first to proceed with booking.</p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Back to Deals
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page-container">
      <div className="booking-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <i className="fas fa-arrow-left"></i> Back
        </button>
        <h1>Complete Your Booking</h1>
      </div>
      <div className="booking-progress">
        <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>
          <span className="step-number">1</span>
          <span className="step-label">Your Details</span>
        </div>
        <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>
          <span className="step-number">2</span>
          <span className="step-label">Travel Dates</span>
        </div>
        <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
          <span className="step-number">3</span>
          <span className="step-label">Review & Confirm</span>
        </div>
      </div>

      <div className="booking-content">
        <div className="booking-summary">
          <h2>Your Booking</h2>
          <div className="deal-card-summary">
            <img src={deal.image} alt={deal.title} />
            <div className="deal-info">
              <h3>{deal.title}</h3>
              <p>{deal.subtitle}</p>
              <div className="price-details">
                <span className="original-price">${deal.originalPrice}</span>
                <span className="discounted-price">${deal.discountedPrice}</span>
                <span className="savings">Save {deal.discount}%</span>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          {currentStep === 1 && (
            <div className="form-step">
              <h3>Your Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-actions">
                <button type="button" onClick={nextStep} className="btn btn-primary">
                  Next
                </button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="form-step">
              <h3>Travel Dates</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="departureDate">Departure Date</label>
                  <input
                    type="date"
                    id="departureDate"
                    name="departureDate"
                    value={formData.departureDate}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="returnDate">Return Date</label>
                  <input
                    type="date"
                    id="returnDate"
                    name="returnDate"
                    value={formData.returnDate}
                    onChange={handleInputChange}
                    required
                    min={formData.departureDate || new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="travelers">Number of Travelers</label>
                <input
                  type="number"
                  id="travelers"
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleInputChange}
                  required
                  min="1"
                  max="10"
                />
              </div>
              <div className="form-actions">
                <button type="button" onClick={prevStep} className="btn btn-secondary">
                  Back
                </button>
                <button type="button" onClick={nextStep} className="btn btn-primary">
                  Next
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="form-step">
              <h3>Review & Confirm</h3>
              <div className="review-summary">
                <h4>Personal Information</h4>
                <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>Phone:</strong> {formData.phone}</p>
                
                <h4>Travel Details</h4>
                <p><strong>Departure:</strong> {formData.departureDate}</p>
                <p><strong>Return:</strong> {formData.returnDate}</p>
                <p><strong>Travelers:</strong> {formData.travelers}</p>
                
                <h4>Special Requests</h4>
                <p>{formData.specialRequests || 'None'}</p>
                
                <div className="form-group">
                  <label htmlFor="specialRequests">Special Requests (Optional)</label>
                  <textarea
                    id="specialRequests"
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="Any special requirements or requests..."
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="button" onClick={prevStep} className="btn btn-secondary">
                  Back
                </button>
                <button type="submit" disabled={isSubmitting} className="btn btn-primary">
                  {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default BookingsPage;