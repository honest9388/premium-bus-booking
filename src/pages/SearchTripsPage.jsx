import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import bannerImage from "../assets/banner.jpg";

export default function SearchTripsPage() {
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);
  const [origins, setOrigins] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/trips");
        const data = await response.json();
        setTrips(data);
        setOrigins([...new Set(data.map((trip) => trip.origin))]);
        setDestinations([...new Set(data.map((trip) => trip.destination))]);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTrips();
  }, []);

  const handleSearch = () => {
    if (!pickup || !destination || !date)
      return alert("Please select pickup, destination, and date");
    navigate("/trips", { state: { pickup, destination, date } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <section
        className="bg-cover bg-center h-80 relative flex items-center justify-center"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/25 flex items-center justify-center">
          <h2 className="text-3xl md:text-4xl text-white font-bold drop-shadow-lg">
            Search Your Trip
          </h2>
        </div>
      </section>

      {/* Search Form */}
      <div className="max-w-5xl mx-auto bg-white p-10 rounded-3xl shadow-2xl -mt-16 relative z-10 animate-fadeIn">
        <h3 className="text-3xl font-bold text-gray-800 text-center mb-10">
          Find Your Trip
        </h3>

        <div className="flex flex-col md:flex-row gap-6 mb-8 justify-center">
          <select
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="p-4 rounded-xl border border-gray-200 shadow-md focus:ring-2 focus:ring-blue-500 transition hover:shadow-lg cursor-pointer"
          >
            <option value="">Select Pickup</option>
            {origins.map((origin) => (
              <option key={origin} value={origin}>
                {origin}
              </option>
            ))}
          </select>

          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="p-4 rounded-xl border border-gray-200 shadow-md focus:ring-2 focus:ring-blue-500 transition hover:shadow-lg cursor-pointer"
          >
            <option value="">Select Destination</option>
            {destinations.map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-4 rounded-xl border border-gray-200 shadow-md focus:ring-2 focus:ring-blue-500 transition hover:shadow-lg cursor-pointer"
          />
        </div>

        <div className="text-center">
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-12 py-4 rounded-full shadow-xl transition transform hover:scale-105"
          >
            Search Buses
          </button>
        </div>
      </div>
    </div>
  );
}
