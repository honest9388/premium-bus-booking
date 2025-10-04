import React from "react";
import { useNavigate } from "react-router-dom";
import bannerImage from "../../assets/banner.jpg";
import { FaBus, FaWallet, FaThumbsUp } from "react-icons/fa";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <section
        className="bg-cover bg-center h-screen relative"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>

        {/* Text content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Welcome to ZamRide
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">
            Find Your Perfect Bus Ride
          </h2>
          <p className="text-lg md:text-xl mb-6">
            Search and book comfortable rides with ease.
          </p>
          <button
            onClick={() => navigate("/search-trips")}
            className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100"
          >
            Book Now
          </button>
        </div>
      </section>

      {/* Why Choose ZamHub */}
      <section className="bg-gray-50 py-20 px-6 md:px-0 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">
          Why Choose ZamRide?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
            <FaBus className="text-blue-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Reliable Service</h3>
            <p className="text-gray-600">
              All buses are verified and safe. Travel with confidence every time.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
            <FaWallet className="text-green-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Affordable Prices</h3>
            <p className="text-gray-600">
              Competitive fares across all routes. Save money without compromising comfort.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
            <FaThumbsUp className="text-yellow-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Easy Booking</h3>
            <p className="text-gray-600">
              Seamless online booking experience. Select your seats and pay quickly.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-6 mt-4">
        <p className="text-sm">&copy; ZamRide 2025. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HeroSection;
