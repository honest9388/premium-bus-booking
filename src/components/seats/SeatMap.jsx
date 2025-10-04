import React, { useState } from "react";

export default function SeatMap({ availableSeats, onContinue }) {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  // Assume 4 seats per row (2 left, 2 right) for standard bus
  const seatsPerRow = 4;
  const rows = Math.ceil(availableSeats / seatsPerRow);

  const generateSeats = () => {
    const seatArray = [];
    for (let i = 1; i <= availableSeats; i++) {
      seatArray.push(i);
    }
    return seatArray;
  };

  const seatArray = generateSeats();

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Bus Screen / Driver */}
      <div className="bg-gray-800 text-white text-center py-2 rounded mb-6">
        Driver / Front
      </div>

      {/* Seats */}
      <div className="grid gap-3">
        {[...Array(rows)].map((_, rowIndex) => {
          const start = rowIndex * seatsPerRow;
          const rowSeats = seatArray.slice(start, start + seatsPerRow);

          return (
            <div key={rowIndex} className="flex justify-between">
              {/* Left Seats */}
              <div className="flex gap-3">
                {rowSeats.slice(0, 2).map((seat) => (
                  <button
                    key={seat}
                    className={`w-10 h-10 rounded bg-green-500 text-white font-bold ${
                      selectedSeats.includes(seat)
                        ? "bg-yellow-400"
                        : "hover:bg-green-600"
                    }`}
                    onClick={() => toggleSeat(seat)}
                  >
                    {seat}
                  </button>
                ))}
              </div>

              {/* Aisle */}
              <div className="w-6"></div>

              {/* Right Seats */}
              <div className="flex gap-3">
                {rowSeats.slice(2, 4).map((seat) => (
                  <button
                    key={seat}
                    className={`w-10 h-10 rounded bg-green-500 text-white font-bold ${
                      selectedSeats.includes(seat)
                        ? "bg-yellow-400"
                        : "hover:bg-green-600"
                    }`}
                    onClick={() => toggleSeat(seat)}
                  >
                    {seat}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Seats Info */}
      <div className="mt-6 text-center">
        <p className="mb-3">
          Selected Seats: {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
        </p>
        <button
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          onClick={() => onContinue(selectedSeats)}
          disabled={selectedSeats.length === 0}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
