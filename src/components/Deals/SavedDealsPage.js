// src/components/Deals/SavedDealsPage.js
import React from 'react';
import './SavedDealsPage.css';

const SavedDealsPage = ({ savedDeals, onRemoveSavedDeal, onBookDeal }) => {  // ✅ use onBookDeal
  if (!savedDeals || savedDeals.length === 0) {
    return (
      <div className="saved-deals-container">
        <h2>My Saved Deals</h2>
        <p>You haven't saved any deals yet.</p>
      </div>
    );
  }

  return (
    <div className="saved-deals-container">
      <h2>My Saved Deals ({savedDeals.length})</h2>
      <div className="saved-deals-list">
        {savedDeals.map(deal => (
          <div 
            key={deal.savedId} 
            className="deal-card"
            onClick={() => onBookDeal(deal)}   // ✅ open booking form directly
          >
            <img src={deal.image} alt={deal.title} className="deal-image" />
            <div className="deal-details">
              <h3>{deal.title}</h3>
              <p className="deal-subtitle">{deal.subtitle}</p>
              <p className="deal-price">${deal.discountedPrice}</p>
              <p className="saved-date">
                Saved on: {new Date(deal.savedDate).toLocaleDateString()}
              </p>
            </div>
            <button 
              className="remove-btn"
              onClick={(e) => {
                e.stopPropagation();
                onRemoveSavedDeal(deal.savedId);
              }}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedDealsPage;
