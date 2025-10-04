// src/pages/SearchPage.jsx
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import TripCard from "../components/TripCard.jsx";
import bannerImage from "../assets/banner.jpg";

export default function SearchPage() {
  const { state } = useLocation();
  const { pickup, destination, date } = state || {};
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [companyFilter, setCompanyFilter] = useState("All");

  useEffect(() => {
    if (!pickup || !destination || !date) return;

    const fetchTrips = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams({ origin: pickup, destination, date });
        const res = await fetch(`http://localhost:5000/api/trips?${params.toString()}`);
        if (!res.ok) throw new Error("Failed to fetch trips");

        const data = await res.json();
        setTrips(data);
      } catch (err) {
        console.error("❌ Fetch trips error:", err);
        setError("Unable to load trips. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, [pickup, destination, date]);

  const handleSelect = (trip) => {
    navigate(`/seats/${trip.id}`, { state: { trip } });
  };

  const displayedTrips = React.useMemo(() => {
    const filtered = companyFilter === "All" ? trips : trips.filter(trip => trip.company === companyFilter);

    const seen = new Set();
    return filtered.filter(trip => {
      const key = `${trip.company}-${trip.origin}-${trip.destination}-${trip.date}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [trips, companyFilter]);

  const companies = ["All", ...new Set(trips.map((t) => t.company))];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <section
        className="bg-cover bg-center h-64 relative"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <h2 className="text-3xl md:text-4xl text-white font-bold text-center">
            Available Trips for {pickup} → {destination} {date && `on ${date}`}
          </h2>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {loading && <p className="text-gray-500 text-center">Loading trips...</p>}
        {error && <p className="text-red-500 text-center">{error}</p>}
        {!loading && trips.length === 0 && (
          <p className="text-gray-600 text-center">
            No trips available for your selected route.
          </p>
        )}

        {!loading && displayedTrips.length > 0 && (
          <>
            {/* Company Filter */}
            <div className="mb-4 text-center">
              <label className="mr-2 font-medium">Filter by Company:</label>
              <select
                className="p-2 border rounded"
                value={companyFilter}
                onChange={(e) => setCompanyFilter(e.target.value)}
              >
                {companies.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
            </div>

            {/* Trips Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {displayedTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  onSelect={handleSelect}
                  rating={trip.rating} // pass rating
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
