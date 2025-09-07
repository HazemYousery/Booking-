// src/components/Booking/BookingForm.js
import React, { useState } from 'react';
import './BookingForm.css';

const BookingForm = ({ destination, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    travelers: 1,
    date: ''
  });
if (!destination) {
  return (
    <div className="booking-modal-overlay" onClick={onClose}>
      <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
        <h3>Error: No destination selected</h3>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.date) {
      alert('Please fill in all required fields.');
      return;
    }

    // Call the onSubmit prop with the booking data
    onSubmit({ ...formData, destination });
  };

  return (
    <div className="booking-modal-overlay" onClick={onClose}>
      <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        <h3>Book Your Trip to {destination.title}</h3>
        <img src={destination.image} alt={destination.title} className="booking-form-image" />
        <p className="booking-price">${destination.price}</p>
        
        <form onSubmit={handleSubmit} name='form'>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="travelers">Number of Travelers</label>
            <input 
              type="number" 
              id="travelers" 
              name="travelers"
              value={formData.travelers}
              onChange={handleChange}
              min="1"
            />
          </div>
          <div className="form-group">
            <label htmlFor="date">Travel Date</label>
            <input 
              type="date" 
              id="date" 
              name="date"
              value={formData.date}
              onChange={handleChange}
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;