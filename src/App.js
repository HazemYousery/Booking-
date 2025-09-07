// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/Auth/AuthContext';
import { BookingProvider } from './components/Booking/BookingContext';
import HomePage from './components/HomePage/HomePage'; // NEW: Create this component
import SavedDealsPage from './components/Deals/SavedDealsPage';
import BookingsPage from './components/Booking/BookingsPage';
import './App.css';

// Main App component with routing and providers
function App() {
  return (
    <Router>
      <AuthProvider>
        <BookingProvider>
          <div className="App">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/bookings" element={<BookingsPage />} />
              <Route path="/saved-deals" element={<SavedDealsPage />} />
           </Routes>
          </div>
        </BookingProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;