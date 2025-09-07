// src/components/FeaturedDestinations/FeaturedDestinations.js
import React, { useState } from 'react';
import DestinationCard from './DestinationCard';
import './FeaturedDestinations.css';

const FeaturedDestinations = ({ onBookNow }) => {
  const [destinations] = useState([
    {
      id: 1,
      name: "Santorini, Greece",
      description: "Experience the beautiful sunsets and white-washed buildings",
      price: 899,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 2,
      name: "Kyoto, Japan",
      description: "Explore ancient temples and beautiful cherry blossoms",
      price: 1129,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 3,
      name: "Machu Picchu, Peru",
      description: "Discover the ancient Incan citadel in the mountains",
      price: 1249,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
  ]);

  return (
    <section className="container">
      <h2 className="section-title">Featured Destinations</h2>
      <div className="featured-grid">
        {destinations.map(destination => (
          <DestinationCard 
            key={destination.id} 
            destination={destination} 
            onBookNow={onBookNow} 
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedDestinations;