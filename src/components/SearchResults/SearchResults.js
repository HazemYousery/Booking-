// src/components/SearchResults/SearchResults.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../Auth/AuthContext';
import DestinationCard from '../FeaturedDestinations/DestinationCard';
import './SearchResults.css';

const SearchResults = ({ searchParams, onClose }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  // Sample destinations data - in a real app, this would come from an API
  const allDestinations = [
    {
      id: 1,
      name: "Santorini, Greece",
      description: "Experience the beautiful sunsets and white-washed buildings",
      price: 899,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      country: "Greece",
      continent: "Europe",
      bestTime: "April to November"
    },
    {
      id: 2,
      name: "Kyoto, Japan",
      description: "Explore ancient temples and beautiful cherry blossoms",
      price: 1129,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      country: "Japan",
      continent: "Asia",
      bestTime: "March to May, September to November"
    },
    {
      id: 3,
      name: "Machu Picchu, Peru",
      description: "Discover the ancient Incan citadel in the mountains",
      price: 1249,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      country: "Peru",
      continent: "South America",
      bestTime: "May to October"
    },
    {
      id: 4,
      name: "Bali, Indonesia",
      description: "Tropical paradise with beautiful beaches and temples",
      price: 799,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      country: "Indonesia",
      continent: "Asia",
      bestTime: "April to October"
    },
    {
      id: 5,
      name: "Paris, France",
      description: "The city of lights with iconic landmarks and cuisine",
      price: 1099,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      country: "France",
      continent: "Europe",
      bestTime: "April to June, October to November"
    },
    {
      id: 6,
      name: "New York City, USA",
      description: "The Big Apple with endless attractions and energy",
      price: 1299,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      country: "USA",
      continent: "North America",
      bestTime: "April to June, September to November"
    }
  ];

  useEffect(() => {
    // Simulate API call delay
    const timer = setTimeout(() => {
      // Filter destinations based on search parameters
      let filteredDestinations = [...allDestinations];
      
      if (searchParams.destination) {
        const searchTerm = searchParams.destination.toLowerCase();
        filteredDestinations = filteredDestinations.filter(dest => 
          dest.name.toLowerCase().includes(searchTerm) || 
          dest.country.toLowerCase().includes(searchTerm) ||
          dest.continent.toLowerCase().includes(searchTerm)
        );
      }
      
      setResults(filteredDestinations);
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [searchParams]);

  if (loading) {
    return (
      <div className="search-results-overlay" onClick={onClose}>
        <div className="search-results" onClick={(e) => e.stopPropagation()}>
          <button className="close-btn" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
          <div className="loading-spinner">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Searching for the best destinations...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results-overlay" onClick={onClose}>
      <div className="search-results" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        
        <h2>
          {searchParams.destination 
            ? `Search Results for "${searchParams.destination}"` 
            : "All Destinations"
          }
        </h2>
        
        <p className="results-count">{results.length} destinations found</p>
        
        {results.length === 0 ? (
          <div className="no-results">
            <i className="fas fa-search"></i>
            <h3>No destinations found</h3>
            <p>Try searching for a different location or browse all destinations</p>
          </div>
        ) : (
          <>
            <div className="results-grid">
              {results.map(destination => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
            
            {!currentUser && (
              <div className="signup-prompt">
                <h3>Create an account to book these destinations</h3>
                <p>Sign up to save your favorite destinations and get exclusive deals</p>
                <button className="btn btn-primary">Sign Up Now</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default SearchResults;