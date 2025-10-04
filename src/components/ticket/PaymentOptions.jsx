// src/components/ticket/PaymentOptions.jsx
import { useState } from "react";

export default function PaymentOptions({ onPaymentResult }) {
  const [method, setMethod] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePayment = () => {
    if (!method) {
      alert("Please select a payment method");
      return;
    }

    setLoading(true);

    // Simulate a fake payment delay (2s)
    setTimeout(() => {
      setLoading(false);

      // Simulate random success/failure (70% success)
      const isSuccess = Math.random() > 0.3;

      if (isSuccess) {
        onPaymentResult({
          success: true,
          method,
          transactionId: "TX-" + Date.now(),
        });
      } else {
        onPaymentResult({
          success: false,
          method,
          error: "Payment failed. Please try again.",
        });
      }
    }, 2000);
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 mt-6">
      <h2 className="text-xl font-bold mb-4">💳 Select Payment Method</h2>
      <div className="space-y-3">
        <label className="flex items-center space-x-3">
          <input
            type="radio"
            name="payment"
            value="mobile-money"
            onChange={(e) => setMethod(e.target.value)}
          />
          <span>📱 Mobile Money (MTN, Airtel, Zamtel)</span>
        </label>
        <label className="flex items-center space-x-3">
          <input
            type="radio"
            name="payment"
            value="card"
            onChange={(e) => setMethod(e.target.value)}
          />
          <span>💳 Credit/Debit Card (Visa, Mastercard)</span>
        </label>
      </div>
      <button
        onClick={handlePayment}
        disabled={loading}
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
      >
        {loading ? "Processing..." : "Proceed to Pay"}
      </button>
    </div>
  );
}
