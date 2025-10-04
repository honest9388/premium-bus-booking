import React from "react";

export default function TripCard({ trip, onSelect }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition cursor-pointer">
      {/* Company */}
      <h2 className="text-xl font-bold text-blue-700 mb-2">{trip.company}</h2>

      {/* Star Rating (Optional) */}
      {trip.rating && (
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className={`text-yellow-500 ${
                i < Math.floor(trip.rating) ? "" : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}
          <span className="ml-2 text-gray-600 text-sm">
            {trip.rating.toFixed(1)}
          </span>
        </div>
      )}

      {/* Route */}
      <p className="text-gray-700 mb-2">
        <span className="font-semibold">From:</span> {trip.origin}{" "}
        <span className="mx-2">→</span>{" "}
        <span className="font-semibold">To:</span> {trip.destination}
      </p>

      {/* Only Departure Time (Arrival Removed) */}
      <p className="text-gray-600 mb-2">
        <span className="font-semibold">Departure:</span> {trip.departure_time}
      </p>

      {/* Date */}
      <p className="text-gray-600 mb-2">
        <span className="font-semibold">Date:</span>{" "}
        {new Date(trip.date).toLocaleDateString()}
      </p>

      {/* Price & Seats */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-gray-800 font-bold">K{trip.price}</p>
        <p className="text-gray-600">Seats Available: {trip.available_seats}</p>
      </div>

      {/* Select Button */}
      <button
        onClick={() => onSelect(trip)}
        className="bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-500 transition"
      >
        Select Trip
      </button>
    </div>
  );
}
