import React, { createContext, useContext, useReducer, useEffect } from "react";
import { useAuth } from "../Auth/AuthContext"; // adjust path if needed

const BookingContext = createContext();

const bookingReducer = (state, action) => {
  switch (action.type) {
    case "ADD_BOOKING":
      return { ...state, bookings: [...state.bookings, action.payload] };
    case "SAVE_DEAL":
      if (state.savedDeals.some((deal) => deal.id === action.payload.id)) return state;
      return { ...state, savedDeals: [...state.savedDeals, action.payload] };
    case "REMOVE_SAVED_DEAL":
      return {
        ...state,
        savedDeals: state.savedDeals.filter((deal) => deal.id !== action.payload),
      };
    case "CANCEL_BOOKING":
      return {
        ...state,
        // bookings: state.bookings.map(booking => 
        //   booking.id === action.payload 
        //     ? { ...booking, status: 'cancelled' } 
        //     : booking
            bookings: state.bookings.filter((booking)=>booking.id !== action.payload),
        
      };
    case "CLEAR_ALL_DATA":
      return { bookings: [], savedDeals: [] };
    case "SET_DATA":
      return action.payload; // replace whole state
    default:
      return state;
  }
};

const initialState = { bookings: [], savedDeals: [] };

export const BookingProvider = ({ children }) => {
  const { currentUser } = useAuth(); // 👈 get the logged-in user
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  // ✅ Load user-specific data on login
  useEffect(() => {
    if (currentUser) {
      const key = `bookingData_${currentUser.email}`;
      const stored = localStorage.getItem(key);
      if (stored) {
        dispatch({ type: "SET_DATA", payload: JSON.parse(stored) });
      } else {
        dispatch({ type: "CLEAR_ALL_DATA" });
      }
    } else {
      // no user = clear state
      dispatch({ type: "CLEAR_ALL_DATA" });
    }
  }, [currentUser]);

  // ✅ Save user-specific data whenever state changes
  useEffect(() => {
    if (currentUser) {
      const key = `bookingData_${currentUser.email}`;
      localStorage.setItem(key, JSON.stringify(state));
    }
  }, [state, currentUser]);

  // Actions
  const addBooking = (booking) => dispatch({ type: "ADD_BOOKING", payload: booking });
  const saveDealForLater = (deal) => {
    if (state.savedDeals.some((d) => d.id === deal.id)) return false;
    dispatch({ type: "SAVE_DEAL", payload: deal });
    return true;
  };
  const removeSavedDeal = (dealId) =>
    dispatch({ type: "REMOVE_SAVED_DEAL", payload: dealId });
  const clearBookingData = () => dispatch({ type: "CLEAR_ALL_DATA" });
  const cancelBooking = (bookingId) =>
    dispatch({ type: "CANCEL_BOOKING", payload: bookingId });

  return (
    <BookingContext.Provider
      value={{
        bookings: state.bookings,
        savedDeals: state.savedDeals,
        addBooking,
        saveDealForLater,
        removeSavedDeal,
        clearBookingData,
        cancelBooking, // Make sure to include this in the provider value
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBookingContext = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBookingContext must be used within a BookingProvider");
  }
  return context;
};