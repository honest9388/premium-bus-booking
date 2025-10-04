import React from "react";

/**
 * Expects booking shaped like:
 * {
 *   id, total_price,
 *   trip: { company, origin, destination, date, departure_time, arrival_time, price },
 *   passengers: [{ passenger_name, passenger_id }]
 * }
 */
const TicketDisplay = ({ booking }) => {
  const trip = booking?.trip || {};
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-2xl font-bold mb-4 text-center">Your Ticket</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
        <div>
          <p><strong>Company:</strong> {trip.company}</p>
          <p><strong>Route:</strong> {trip.origin} → {trip.destination}</p>
          <p>
            <strong>Date:</strong>{" "}
            {trip.date ? new Date(trip.date).toLocaleDateString() : "-"}
          </p>
          <p>
            <strong>Time:</strong>{" "}
            {trip.departure_time?.slice(0,5)} — {trip.arrival_time?.slice(0,5)}
          </p>
        </div>
        <div>
          <p><strong>Booking ID:</strong> {booking?.id}</p>
          <p><strong>Total Paid:</strong> K{Number(booking?.total_price || 0)}</p>
          <p><strong>Seat Price:</strong> K{Number(trip.price || 0)}</p>
        </div>
      </div>

      <div className="mt-4">
        <h4 className="font-semibold mb-2">Passengers</h4>
        <ul className="list-disc ml-5 text-gray-700">
          {(booking?.passengers || []).map((p, idx) => (
            <li key={idx}>{p.passenger_name} — {p.passenger_id}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TicketDisplay;
