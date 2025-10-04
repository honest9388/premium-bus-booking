import React, { useState, useEffect } from "react";

const SearchForm = ({ onSearch }) => {
  const [routes, setRoutes] = useState([]);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    // Fetch routes from backend when component mounts
    const fetchRoutes = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/routes");
        if (!res.ok) throw new Error("Failed to fetch routes");
        const data = await res.json();
        setRoutes(data);
      } catch (err) {
        console.error("❌ Error fetching routes:", err);
      }
    };
    fetchRoutes();
  }, []);

  // Get unique origins
  const uniqueOrigins = [...new Set(routes.map((r) => r.origin))];
  // Get destinations for the selected origin
  const filteredDestinations = routes
    .filter((r) => r.origin === origin)
    .map((r) => r.destination);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!origin || !destination || !date) {
      alert("Please select origin, destination and date.");
      return;
    }
    onSearch?.({ origin, destination, date });
  };

  return (
    <form
      id="search"
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-lg p-6 grid grid-cols-1 md:grid-cols-4 gap-4"
    >
      {/* Origin Dropdown */}
      <select
        value={origin}
        onChange={(e) => {
          setOrigin(e.target.value);
          setDestination(""); // Reset destination if origin changes
        }}
        className="border border-gray-300 rounded px-4 py-2"
        required
      >
        <option value="">Select Origin</option>
        {uniqueOrigins.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>

      {/* Destination Dropdown */}
      <select
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        className="border border-gray-300 rounded px-4 py-2"
        required
        disabled={!origin}
      >
        <option value="">Select Destination</option>
        {filteredDestinations.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      {/* Date Picker */}
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border border-gray-300 rounded px-4 py-2"
        required
      />

      {/* Search Button */}
      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
};

export default SearchForm;
