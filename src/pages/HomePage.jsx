import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const [trips, setTrips] = useState([]);
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/trips");
        const data = await response.json();
        setTrips(data);
      } catch (err) {
        console.error("Failed to fetch trips:", err);
      }
    };

    fetchTrips();
  }, []);

  const handleSearch = () => {
    if (!pickup || !destination) {
      alert("Please select both pickup and destination.");
      return;
    }
    navigate("/search", { state: { pickup, destination } });
  };

  // Unique cities for dropdowns
  const origins = Array.from(new Set(trips.map((trip) => trip.origin)));
  const destinations = Array.from(new Set(trips.map((trip) => trip.destination)));

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col justify-center items-center px-4"
      style={{ backgroundImage: "url('/images/banner6(1).jpg')" }}
    >
      <div className="bg-black bg-opacity-60 p-10 rounded-xl shadow-lg max-w-lg w-full text-center">
        <h1 className="text-5xl font-bold text-white mb-4">Welcome to ZambiaRide</h1>
        <p className="text-gray-200 mb-8 text-lg">
          Find and book your bus trip easily.
        </p>

        <div className="flex flex-col gap-4">
          <select
            className="p-3 rounded-lg focus:outline-none"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
          >
            <option value="">Select From</option>
            {origins.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>

          <select
            className="p-3 rounded-lg focus:outline-none"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          >
            <option value="">Select To</option>
            {destinations.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>

          <button
            onClick={handleSearch}
            className="bg-yellow-400 text-gray-900 font-bold py-3 rounded-lg hover:bg-yellow-300 transition"
          >
            Search Trips
          </button>
        </div>
      </div>
    </div>
  );
}
