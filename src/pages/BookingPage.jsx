import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import bannerImage from "../assets/banner.jpg";

export default function BookingPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const trip = state?.trip;
  const selectedSeats = state?.selectedSeats || [];

  const [passengerName, setPassengerName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!trip || selectedSeats.length === 0) {
      navigate("/search-trips", { replace: true });
    }
  }, [trip, selectedSeats, navigate]);

  const handleBooking = async () => {
    if (!passengerName || !phone) {
      return alert("Please fill in all passenger details.");
    }

    try {
      setLoading(true);

      // Construct booking payload
      const payload = {
        user_id: 1, // Replace with logged-in user ID
        trip_id: trip.id,
        seats: selectedSeats,
        passengers: [
          {
            name: passengerName,
            phone: phone,
          },
        ],
      };

      // Post booking to API
      const res = await axios.post("http://localhost:5000/api/bookings", payload);

      if (res.status === 200 || res.status === 201) {
        const bookingId = res.data.booking_id;

        // Construct full booking object including trip and total price
        const fullBooking = {
          id: bookingId,
          seats: selectedSeats,
          passengers: [{ name: passengerName, phone }],
          total_price: trip.price * selectedSeats.length,
          trip: trip,
        };

        navigate(`/ticket/${bookingId}`, {
          state: { booking: fullBooking },
        });
      } else {
        alert(res.data.message || "Could not create booking. Please try again.");
      }
    } catch (err) {
      console.error("Booking Error:", err);
      alert("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!trip || selectedSeats.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-700 text-xl">No booking found. Please select a trip first.</p>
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
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <h2 className="text-3xl md:text-4xl text-white font-bold">Booking Details</h2>
        </div>
      </section>

      {/* Booking Form */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:flex md:gap-6">
          {/* Passenger Form */}
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Passenger Details</h3>
            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={passengerName}
                onChange={(e) => setPassengerName(e.target.value)}
                className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Trip Summary */}
          <div className="flex-1 mt-6 md:mt-0 bg-gray-50 p-4 rounded-xl shadow-inner">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Trip Summary</h3>
            <p><strong>Company:</strong> {trip.company}</p>
            <p><strong>Route:</strong> {trip.origin} → {trip.destination}</p>
            <p><strong>Departure:</strong> {trip.departure_time}</p>
            <p><strong>Seats:</strong> {selectedSeats.join(", ")}</p>
            <p className="text-lg font-bold mt-2">
              Total Price: K{(trip.price * selectedSeats.length).toFixed(2)}
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <button
            onClick={handleBooking}
            disabled={loading}
            className={`${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            } text-white font-semibold px-8 py-3 rounded-full shadow-lg transition transform hover:scale-105`}
          >
            {loading ? "Processing..." : "Confirm Booking"}
          </button>
        </div>
      </div>
    </div>
  );
}
