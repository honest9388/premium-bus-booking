import React from "react";

const BookingSummary = ({ passenger, trip, seats }) => {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-xl font-bold mb-4">Booking Summary</h3>
      <p><strong>Name:</strong> {passenger.name}</p>
      <p><strong>Phone:</strong> {passenger.phone}</p>
      <p><strong>Route:</strong> {trip.from} → {trip.to}</p>
      <p><strong>Date:</strong> {trip.date}</p>
      <p><strong>Seats:</strong> {seats.join(", ")}</p>
      <p className="font-bold text-lg text-blue-600">
        Total: K{seats.length * trip.price}
      </p>
    </div>
  );
};

export default BookingSummary;
