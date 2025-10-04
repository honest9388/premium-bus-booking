import React from "react";

const TripSummary = ({ trip, selectedSeats = [] }) => {
  const total = (selectedSeats.length || 0) * Number(trip?.price || 0);

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-xl font-bold mb-4">Trip Summary</h3>
      <div className="space-y-1 text-gray-700">
        <p><strong>Company:</strong> {trip?.company}</p>
        <p><strong>Route:</strong> {trip?.origin} → {trip?.destination}</p>
        <p>
          <strong>Date:</strong>{" "}
          {trip?.date ? new Date(trip.date).toLocaleDateString() : "-"}
        </p>
        <p>
          <strong>Time:</strong>{" "}
          {trip?.departure_time?.slice(0,5)} — {trip?.arrival_time?.slice(0,5)}
        </p>
        <p><strong>Selected Seats:</strong> {selectedSeats.join(", ") || "None"}</p>
      </div>
      <p className="mt-3 font-bold text-lg text-blue-600">Total: K{total}</p>
    </div>
  );
};

export default TripSummary;
