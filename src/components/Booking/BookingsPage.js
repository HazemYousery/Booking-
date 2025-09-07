// src/components/Booking/BookingPage.js
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../Auth/AuthContext';
import { useBookingContext } from './BookingContext';
import './BookingsPage.css';

const BookingsPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { addBooking } = useBookingContext();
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
    
    // Create booking object
    const bookingData = {
      id: Date.now(),
      deal: deal,
      customerInfo: formData,
      bookingDate: new Date().toISOString(),
      status: 'confirmed',
      totalPrice: deal ? deal.discountedPrice * formData.travelers : 0
    };

    // Add to context
    addBooking(bookingData);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Booking confirmed! Check your email for details.');
      navigate('/bookings');
    }, 2000);
  };

  // Navigation between steps
  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => setCurrentStep(prev => prev - 1);

  // Validate current step
  const validateStep = (step) => {
    switch(step) {
      case 1:
        return formData.firstName && formData.lastName && formData.email && formData.phone;
      case 2:
        return formData.departureDate && formData.returnDate && formData.travelers;
      default:
        return true;
    }
  };

  // Calculate trip duration
  const calculateDuration = () => {
    if (formData.departureDate && formData.returnDate) {
      const start = new Date(formData.departureDate);
      const end = new Date(formData.returnDate);
      const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      return duration > 0 ? duration : 0;
    }
    return 0;
  };

  // Calculate total price
  const calculateTotalPrice = () => {
    if (deal) {
      return deal.discountedPrice * formData.travelers;
    }
    return 0;
  };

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
              {currentStep >= 2 && formData.travelers > 1 && (
                <div className="traveler-details">
                  <p>{formData.travelers} travelers</p>
                </div>
              )}
            </div>
          </div>

          {currentStep >= 2 && formData.departureDate && (
            <div className="booking-details">
              <h4>Trip Details</h4>
              <p><strong>Duration:</strong> {calculateDuration()} days</p>
              <p><strong>Travelers:</strong> {formData.travelers}</p>
            </div>
          )}

          {currentStep === 3 && (
            <div className="price-summary">
              <h4>Price Summary</h4>
              <div className="price-breakdown">
                <div className="price-item">
                  <span>Base Price ({formData.travelers} {formData.travelers === 1 ? 'person' : 'people'})</span>
                  <span>${deal.discountedPrice * formData.travelers}</span>
                </div>
                <div className="price-total">
                  <strong>Total</strong>
                  <strong>${calculateTotalPrice()}</strong>
                </div>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          {currentStep === 1 && (
            <div className="form-step">
              <h3>Your Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your first name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your last name"
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div className="form-actions">
                <button type="button" onClick={nextStep} className="btn btn-primary" disabled={!validateStep(1)}>
                  Continue to Dates
                </button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="form-step">
              <h3>Travel Dates</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="departureDate">Departure Date *</label>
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
                  <label htmlFor="returnDate">Return Date *</label>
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
                <label htmlFor="travelers">Number of Travelers *</label>
                <select
                  id="travelers"
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleInputChange}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                  ))}
                </select>
              </div>
              <div className="form-actions">
                <button type="button" onClick={prevStep} className="btn btn-outline">
                  Back
                </button>
                <button type="button" onClick={nextStep} className="btn btn-primary" disabled={!validateStep(2)}>
                  Review Booking
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="form-step">
              <h3>Review Your Booking</h3>
              
              <div className="review-section">
                <h4>Personal Information</h4>
                <div className="review-info">
                  <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p><strong>Phone:</strong> {formData.phone}</p>
                </div>
              </div>
              
              <div className="review-section">
                <h4>Travel Details</h4>
                <div className="review-info">
                  <p><strong>Departure:</strong> {new Date(formData.departureDate).toLocaleDateString()}</p>
                  <p><strong>Return:</strong> {new Date(formData.returnDate).toLocaleDateString()}</p>
                  <p><strong>Duration:</strong> {calculateDuration()} days</p>
                  <p><strong>Travelers:</strong> {formData.travelers}</p>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="specialRequests">Special Requests (Optional)</label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Any special requirements, dietary restrictions, or additional requests?"
                />
              </div>
              
              <div className="terms-agreement">
                <label className="checkbox-label">
                  <input type="checkbox" required />
                  <span>I agree to the terms and conditions and privacy policy</span>
                </label>
              </div>
              
              <div className="form-actions">
                <button type="button" onClick={prevStep} className="btn btn-outline">
                  Back
                </button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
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