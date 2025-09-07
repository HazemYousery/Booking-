// src/components/Deals/DealsContainer.js
import React, { useState, useEffect } from "react";
import DealDetailsModal from "./DealDetailsModal";
import SavedDealsPage from "./SavedDealsPage";
import BookedDealsPage from "./BookedDealsPage";

const DealsContainer = ({ deals }) => {
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load saved deals
  const [savedDeals, setSavedDeals] = useState(() => {
    const stored = localStorage.getItem("savedDeals");
    return stored ? JSON.parse(stored) : [];
  });

  // Load booked deals
  const [bookedDeals, setBookedDeals] = useState(() => {
    const stored = localStorage.getItem("bookedDeals");
    return stored ? JSON.parse(stored) : [];
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("savedDeals", JSON.stringify(savedDeals));
  }, [savedDeals]);

  useEffect(() => {
    localStorage.setItem("bookedDeals", JSON.stringify(bookedDeals));
  }, [bookedDeals]);

  const handleOpenDeal = (deal) => {
    setSelectedDeal(deal);
    setIsModalOpen(true);
  };

  const handleCloseDeal = () => {
    setSelectedDeal(null);
    setIsModalOpen(false);
  };

  const handleSaveForLater = (deal) => {
    const savedDeal = {
      ...deal,
      savedId: Date.now(),
      savedDate: new Date().toISOString(),
    };
    setSavedDeals((prev) => [...prev, savedDeal]);
    alert(`"${deal.title}" saved successfully!`);
  };

  const handleBookNow = (deal) => {
    const bookedDeal = {
      ...deal,
      bookedId: Date.now(),
      bookedDate: new Date().toISOString(),
    };
    setBookedDeals((prev) => [...prev, bookedDeal]);
    alert(`"${deal.title}" booked successfully!`);
  };

  const handleRemoveSavedDeal = (id) => {
    setSavedDeals((prev) => prev.filter((d) => d.savedId !== id));
  };

  const handleRemoveBookedDeal = (id) => {
    setBookedDeals((prev) => prev.filter((d) => d.bookedId !== id));
  };

  return (
    <div>
      {/* Example button to open first deal */}
      <button onClick={() => handleOpenDeal(deals[0])}>Open Deal</button>

      <DealDetailsModal
        deal={selectedDeal}
        isOpen={isModalOpen}
        onClose={handleCloseDeal}
        onSaveForLater={handleSaveForLater}
        onBookNow={handleBookNow}
      />

      <SavedDealsPage
        savedDeals={savedDeals}
        onRemoveSavedDeal={handleRemoveSavedDeal}
        onDealClick={handleOpenDeal}
      />

      <BookedDealsPage
        bookedDeals={bookedDeals}
        onRemoveBookedDeal={handleRemoveBookedDeal}
        onDealClick={handleOpenDeal}
      />
    </div>
  );
};

export default DealsContainer;
