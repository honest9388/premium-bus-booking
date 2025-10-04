import React from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import HeroSection from "./components/search/HeroSection";

// Pages
import SearchTripsPage from "./pages/SearchTripsPage";
import SearchPage from "./pages/SearchPage";
import SeatSelectionPage from "./pages/SeatSelectionPage";
import BookingPage from "./pages/BookingPage";
import TicketPreviewPage from "./pages/TicketPreviewPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import AdminPage from "./pages/AdminPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import NewsPage from "./pages/NewsPage";
import CompanyInfoPage from "./pages/CompanyInfoPage.jsx";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar appears on every page */}
      <Navbar />

      <Routes>
        {/* Home */}
        <Route path="/" element={<HeroSection />} />

        {/* Search Trips */}
        <Route path="/search-trips" element={<SearchTripsPage />} />

        {/* Available Trips */}
        <Route path="/trips" element={<SearchPage />} />

        {/* Seat Selection */}
        <Route path="/seats/:tripId" element={<SeatSelectionPage />} />

        {/* Booking Page */}
        <Route path="/booking/:tripId" element={<BookingPage />} />

        {/* Ticket Preview */}
        <Route path="/ticket/:bookingId" element={<TicketPreviewPage />} />

        {/* My Bookings */}
        <Route path="/my-bookings" element={<MyBookingsPage />} />

        {/* Admin Login */}
        <Route path="/admin-login" element={<AdminLoginPage />} />

        {/* Admin Dashboard */}
        <Route path="/admin" element={<AdminPage />} />

        {/* Contact Page */}
        <Route path="/contact" element={<ContactPage />} />

        {/* Login / Sign Up */}
        <Route path="/login" element={<LoginPage />} />

        {/* Latest News */}
        <Route path="/news" element={<NewsPage />} />

        {/* Company Info Page */}
        <Route path="/company-info" element={<CompanyInfoPage />} />

        {/* 404 Fallback */}
        <Route
          path="*"
          element={
            <h1 className="text-center text-2xl mt-20">
              404 - Page Not Found
            </h1>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
