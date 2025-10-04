import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import bannerImage from "../assets/banner.jpg";

export default function SeatSelectionPage() {
  const { tripId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(state?.trip || null);
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(!trip);
  const [error, setError] = useState("");

  // Fetch trip if not passed via state
  useEffect(() => {
    if (!trip) {
      const fetchTrip = async () => {
        try {
          setLoading(true);
          const res = await fetch(`http://localhost:5000/api/trips/${tripId}`);
          if (!res.ok) throw new Error("Trip not found");
          const data = await res.json();
          setTrip(data);
        } catch (err) {
          console.error(err);
          setError("Trip not found. Please go back and select a trip.");
        } finally {
          setLoading(false);
        }
      };
      fetchTrip();
    }
  }, [trip, tripId]);

  // Generate seat layout
  useEffect(() => {
    if (trip) {
      const totalSeats = trip.total_seats || 50;
      let bookedSeats = [];

      if (trip.booked_seats) {
        if (Array.isArray(trip.booked_seats)) {
          bookedSeats = trip.booked_seats;
        } else if (typeof trip.booked_seats === "string") {
          bookedSeats = trip.booked_seats
            .split(",")
            .map((s) => parseInt(s.trim(), 10))
            .filter((n) => !isNaN(n));
        }
      }

      const seatLayout = Array.from({ length: totalSeats }, (_, i) => ({
        id: i + 1,
        booked: bookedSeats.includes(i + 1),
      }));

      setSeats(seatLayout);
    }
  }, [trip]);

  const toggleSeat = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    navigate(`/booking/${trip.id}`, {
      state: { trip, selectedSeats },
    });
  };

  const handleMoreInfo = () => {
    navigate("/company-info", { state: { trip } });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-700 text-xl">Loading trip details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-red-600 text-lg font-semibold mb-4">{error}</p>
        <button
          onClick={() => navigate("/search-trips")}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Back to Search
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <section
        className="bg-cover bg-center h-64 relative"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h2 className="text-3xl md:text-4xl text-white font-bold">
            Select Your Seats
          </h2>
        </div>
      </section>

      {/* Seat Selection Panel */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Trip Info */}
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-2">
              {trip.company}
            </h3>
            <p className="text-gray-600 text-lg">
              {trip.origin} → {trip.destination}
            </p>
            <p className="text-gray-500 mt-1">
              Departure: {trip.departure_time}
            </p>
            <p className="text-gray-700 mt-1 mb-4">
              Price: <span className="font-semibold">K{trip.price}</span> per seat
            </p>

            {/* More Info Button */}
            <button
              onClick={handleMoreInfo}
              className="bg-gray-800 hover:bg-gray-900 text-white font-semibold px-5 py-2 rounded-full shadow-md transition"
            >
              More Info
            </button>
          </div>

          {/* Seat Grid */}
          <div className="flex justify-center gap-8 mb-6">
            {/* Left Side */}
            <div className="grid grid-cols-2 gap-3">
              {seats.filter((_, idx) => idx % 4 < 2).map((seat) => (
                <button
                  key={seat.id}
                  disabled={seat.booked}
                  onClick={() => toggleSeat(seat.id)}
                  className={`w-14 h-14 rounded-lg border font-semibold transition 
                    ${
                      seat.booked
                        ? "bg-red-500 text-white cursor-not-allowed"
                        : selectedSeats.includes(seat.id)
                        ? "bg-blue-600 text-white shadow-lg"
                        : "bg-green-200 hover:bg-green-300"
                    }`}
                >
                  {seat.id}
                </button>
              ))}
            </div>

            {/* Aisle */}
            <div className="w-10"></div>

            {/* Right Side */}
            <div className="grid grid-cols-2 gap-3">
              {seats.filter((_, idx) => idx % 4 >= 2).map((seat) => (
                <button
                  key={seat.id}
                  disabled={seat.booked}
                  onClick={() => toggleSeat(seat.id)}
                  className={`w-14 h-14 rounded-lg border font-semibold transition 
                    ${
                      seat.booked
                        ? "bg-red-500 text-white cursor-not-allowed"
                        : selectedSeats.includes(seat.id)
                        ? "bg-blue-600 text-white shadow-lg"
                        : "bg-green-200 hover:bg-green-300"
                    }`}
                >
                  {seat.id}
                </button>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex justify-center gap-6 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-green-200 rounded border"></span>
              <span className="text-gray-700">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-blue-600 rounded border"></span>
              <span className="text-gray-700">Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-red-500 rounded border"></span>
              <span className="text-gray-700">Booked</span>
            </div>
          </div>

          {/* Selected Seats & Proceed */}
          <div className="text-center">
            <p className="mb-4 text-gray-700 text-lg">
              Selected Seats:{" "}
              <span className="font-semibold">
                {selectedSeats.join(", ") || "None"}
              </span>
            </p>
            <button
              onClick={handleProceed}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-full shadow-xl transition transform hover:scale-105"
            >
              Proceed to Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
