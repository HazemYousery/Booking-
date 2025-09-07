// src/components/Hero/Hero.js
import React, { useState } from 'react';
import { useAuth } from '../Auth/AuthContext';
import SearchResults from '../SearchResults/SearchResults';
import './Hero.css';

const Hero = () => {
  const [search, setSearch] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    travelers: '1'
  });
  const [showResults, setShowResults] = useState(false);

  const { currentUser } = useAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    setShowResults(true);
  };

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>
            {currentUser 
              ? `Welcome back, ${currentUser.name}! Ready for your next journey?` 
              : 'Discover Your Next Journey'
            }
          </h1>
          <p>
            {currentUser
              ? "Let's find your next adventure together"
              : "Explore the world's most beautiful places and create memories that last a lifetime"
            }
          </p>
          
          <div className="search-box">
            <div className="search-input">
              <label>Destination</label>
              <input 
                type="text" 
                placeholder="Where do you want to go?"
                value={search.destination}
                onChange={(e) => setSearch({...search, destination: e.target.value})}
              />
            </div>
            <div className="search-input">
              <label>Check In</label>
              <input 
                type="date"
                value={search.checkIn}
                onChange={(e) => setSearch({...search, checkIn: e.target.value})}
              />
            </div>
            <div className="search-input">
              <label>Check Out</label>
              <input 
                type="date"
                value={search.checkOut}
                onChange={(e) => setSearch({...search, checkOut: e.target.value})}
              />
            </div>
            <div className="search-input">
              <label>Travelers</label>
              <select 
                value={search.travelers}
                onChange={(e) => setSearch({...search, travelers: e.target.value})}
              >
                <option value="1">1 Traveler</option>
                <option value="2">2 Travelers</option>
                <option value="3">3 Travelers</option>
                <option value="4">4+ Travelers</option>
              </select>
            </div>
            <button className="btn btn-primary search-btn" onClick={handleSearch}>
              <i className="fas fa-search"></i> Search
            </button>
          </div>
        </div>
      </section>
      
      {showResults && (
        <SearchResults 
          searchParams={search} 
          onClose={() => setShowResults(false)} 
        />
      )}
    </>
  );
};

export default Hero;