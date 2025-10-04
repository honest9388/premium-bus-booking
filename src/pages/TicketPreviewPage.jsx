import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";

export default function TicketPreviewPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const booking = state?.booking;

  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState("");

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-700 text-xl">No booking found.</p>
      </div>
    );
  }

  const handlePayment = () => {
    if (!method) {
      alert("Please select a payment method");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);

      const isSuccess = Math.random() > 0.3; // 70% chance success

      if (isSuccess) {
        alert("✅ Payment Successful via " + method);
        setPaid(true);
      } else {
        alert("❌ Payment failed. Please try again.");
      }
    }, 2000);
  };

  const handleDownload = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("🎫 Bus Ticket", 20, 20);
    doc.setFontSize(12);
    doc.text(`Booking ID: ${booking.id}`, 20, 40);
    doc.text(
      `Trip: ${booking.trip?.origin || "N/A"} → ${booking.trip?.destination || "N/A"}`,
      20,
      50
    );
    doc.text(`Company: ${booking.trip?.company || "N/A"}`, 20, 60);
    doc.text(`Departure: ${booking.trip?.departure_time || "N/A"}`, 20, 70);
    doc.text(
      `Seats: ${Array.isArray(booking.seats) ? booking.seats.join(", ") : booking.seats || "N/A"}`,
      20,
      80
    );
    doc.text(
      `Total Price: K${Number(booking.total_price || 0).toFixed(2)}`,
      20,
      90
    );

    doc.text("Passengers:", 20, 110);
    booking.passengers?.forEach((p, i) => {
      doc.text(`${i + 1}. ${p.name || "N/A"} (${p.phone || "N/A"})`, 20, 120 + i * 10);
    });

    doc.save(`ticket_${booking.id}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold mb-4 text-center">🎫 Ticket Preview</h2>
        <p><strong>Booking ID:</strong> {booking.id}</p>
        <p>
          <strong>Trip:</strong>{" "}
          {booking.trip?.origin || "N/A"} → {booking.trip?.destination || "N/A"}
        </p>
        <p><strong>Company:</strong> {booking.trip?.company || "N/A"}</p>
        <p><strong>Departure:</strong> {booking.trip?.departure_time || "N/A"}</p>
        <p>
          <strong>Seats:</strong>{" "}
          {Array.isArray(booking.seats) ? booking.seats.join(", ") : booking.seats || "N/A"}
        </p>
        <p>
          <strong>Total Price:</strong> K{Number(booking.total_price || 0).toFixed(2)}
        </p>

        <div className="mt-4">
          <h3 className="font-semibold mb-2">Passengers</h3>
          <ul className="list-disc pl-5">
            {booking.passengers?.map((p, i) => (
              <li key={i}>{p.name || "N/A"} ({p.phone || "N/A"})</li>
            ))}
          </ul>
        </div>

        {/* Payment or Download Section */}
        {!paid ? (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">💳 Select Payment Method</h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="payment"
                  value="Mobile Money"
                  onChange={(e) => setMethod(e.target.value)}
                />
                <span>📱 Mobile Money (MTN, Airtel, Zamtel)</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="payment"
                  value="Card"
                  onChange={(e) => setMethod(e.target.value)}
                />
                <span>💳 Debit / Credit Card</span>
              </label>
            </div>
            <button
              onClick={handlePayment}
              disabled={loading}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-full transition disabled:bg-gray-400"
            >
              {loading ? "Processing..." : "Proceed to Pay"}
            </button>
          </div>
        ) : (
          <button
            onClick={handleDownload}
            className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-full transition"
          >
            ⬇️ Download Ticket
          </button>
        )}

        <button
          onClick={() => navigate("/")}
          className="mt-4 w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 rounded-full transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
