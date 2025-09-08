// src/components/HomePage/HomePage.js
import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookingContext } from '../Booking/BookingContext';
import { useAuth } from '../Auth/AuthContext';
import Header from '../Header/Header';
import Hero from '../Hero/Hero';
import FeaturedDestinations from '../FeaturedDestinations/FeaturedDestinations';
import TouristAttractions from '../TouristAttractions/TouristAttractions';
import BookingSteps from '../BookingSteps/BookingSteps';
import Footer from '../Footer/Footer';
import DealDetailsModal from '../Deals/DealDetailsModal';
import './HomePage.css'

const HomePage = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState('home'); 
  
  const homeRef = useRef(null);
  const destinationsRef = useRef(null);
  const attractionsRef = useRef(null);
  const dealsRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const { saveDealForLater, savedDeals, removeSavedDeal } = useBookingContext();

  const navigateTo = (page) => {
    if (page === 'bookings' || page === 'saved-deals') {
      navigate(`/${page}`);
    } else {
      setCurrentPage(page);
    }
  };

  const scrollToSection = (sectionRef) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 0);
    } else {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenModal = (deal) => {
    setSelectedDeal(deal);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDeal(null);
  };

  // Navigate to booking page
  const handleBookNow = (deal) => {
    navigate('/bookings', { state: { deal } });
    setIsModalOpen(false);
  };

  const handleSaveForLater = (deal) => {
    const wasSaved = saveDealForLater(deal);
    if (wasSaved) {
      alert(`Saved for later: ${deal.title}`);
    } else {
      alert(`"${deal.title}" is already in your saved deals!`);
    }
  };
  
  const renderPage = () => {
    switch(currentPage) {
      case 'home':
      default:
        return (
          <>
            <div ref={homeRef}><Hero /></div>
            <div ref={destinationsRef}>
              <FeaturedDestinations onBookNow={handleBookNow} />
            </div>
            <div ref={attractionsRef}><TouristAttractions onDealClick={handleOpenModal} /></div>
            <div ref={dealsRef}>
              <BookingSteps 
                onDealClick={handleOpenModal}
                onBookNow={handleBookNow}
                onSaveForLater={handleSaveForLater}
              />
            </div>
            <div ref={aboutRef}>
              <section className="container">
                <h2 className="section-title">About Us</h2>
                <div className="about-content">
                  <p>Voyago is your trusted travel companion, helping you discover the world's most amazing places and create unforgettable memories.</p>
                </div>
              </section>
            </div>
            <div ref={contactRef}>
              <section className="container">
                <h2 className="section-title">Contact Us</h2>
                <div className="contact-content">
                  <p>Have questions or need help with your booking?</p>
                </div>
              </section>
            </div>
            <Footer />
            
            {/* Fixed Saved Items Button that works on all screens
            <div className="saved-items-container">
              <div className="saved-items-badge">
                <span className="saved-count">{savedDeals.length}</span>
                <button 
                  onClick={() => navigateTo('saved-deals')}
                  className="saved-items-button"
                  aria-label="View saved deals"
                >
                  <span className="button-icon">💼</span>
                  <span className="button-text">Saved Deals</span>
                </button>
              </div>
              <button 
                onClick={() => navigateTo('bookings')}
                className="saved-items-button"
                aria-label="View bookings"
              >
                <span className="button-icon">📋</span>
                <span className="button-text">My Bookings</span>
              </button>
            </div> */}
          </>
        );
    }
  };

  return (
    <>
      <Header 
        scrollToSection={scrollToSection}
        homeRef={homeRef}
        destinationsRef={destinationsRef}
        attractionsRef={attractionsRef}
        dealsRef={dealsRef}
        aboutRef={aboutRef}
        contactRef={contactRef}
        navigateTo={navigateTo}
        savedDealsCount={savedDeals.length}
      />
      
      {renderPage()}
      
      <DealDetailsModal
        deal={selectedDeal}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onBookNow={handleBookNow}
        onSaveForLater={handleSaveForLater}
      />
    </>
  );
};

export default HomePage;