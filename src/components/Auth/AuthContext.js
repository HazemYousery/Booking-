import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [savedDeals, setSavedDeals] = useState([]);

  // ✅ Load user + data from localStorage on page refresh
  useEffect(() => {
    const storedUser = localStorage.getItem("userData");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setCurrentUser(parsedUser);

      const userBookings = localStorage.getItem(`bookings_${parsedUser.email}`);
      const userDeals = localStorage.getItem(`savedDeals_${parsedUser.email}`);

      setBookings(userBookings ? JSON.parse(userBookings) : []);
      setSavedDeals(userDeals ? JSON.parse(userDeals) : []);
    }
  }, []);

  // ----- AUTH -----
  const login = (userData) => {
    setCurrentUser(userData);
    localStorage.setItem("userData", JSON.stringify(userData));

    // Load saved data for this user
    const userBookings = localStorage.getItem(`bookings_${userData.email}`);
    const userDeals = localStorage.getItem(`savedDeals_${userData.email}`);
    setBookings(userBookings ? JSON.parse(userBookings) : []);
    setSavedDeals(userDeals ? JSON.parse(userDeals) : []);
  };

  const logout = () => {
    setCurrentUser(null);
    setBookings([]);
    setSavedDeals([]);
    localStorage.removeItem("userData");
    // ⚠️ We do NOT delete bookings/deals here, so they stay saved for next login
  };

  // ----- BOOKINGS -----
  const addBooking = (booking) => {
    if (!currentUser?.email) return;
    const updated = [...bookings, booking];
    setBookings(updated);
    localStorage.setItem(`bookings_${currentUser.email}`, JSON.stringify(updated));
  };

  // ----- SAVED DEALS -----
  const saveDeal = (deal) => {
    if (!currentUser?.email) return;
    const updated = [...savedDeals, deal];
    setSavedDeals(updated);
    localStorage.setItem(`savedDeals_${currentUser.email}`, JSON.stringify(updated));
  };

  const value = {
    currentUser,
    bookings,
    savedDeals,
    login,
    logout,
    addBooking,
    saveDeal,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
