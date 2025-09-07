// src/components/TouristAttractions/AttractionCard.js
import React from 'react';

const AttractionCard = ({ attraction }) => {
  return (
    <div className="attraction-card">
      <div className="attraction-img">
        <img src={attraction.image} alt={attraction.name} />
      </div>
      <div className="attraction-content">
        <h3>{attraction.name}</h3>
        <p>{attraction.location}</p>
      </div>
    </div>
  );
};

export default AttractionCard;