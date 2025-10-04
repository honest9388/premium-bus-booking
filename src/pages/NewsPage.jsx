import React, { useState, useEffect } from "react";

export default function NewsPage() {
  // In real system, fetch from API. For now, static demo
  const [news, setNews] = useState([]);

  useEffect(() => {
    // Simulate fetching latest bus-related news
    const sampleNews = [
      {
        id: 1,
        title: "New Luxury Coaches Added 🚍",
        date: "2025-10-01",
        content:
          "We are excited to announce the addition of 5 new luxury coaches on the Lusaka–Ndola route. Passengers can now enjoy more comfort, extra legroom, and free onboard Wi-Fi.",
      },
      {
        id: 2,
        title: "Mobile Payments Now Supported 📱",
        date: "2025-09-20",
        content:
          "Booking has become easier! You can now pay using Airtel Money, MTN Mobile Money, and Visa/MasterCard through our Flutterwave integration.",
      },
      {
        id: 3,
        title: "Holiday Travel Advisory 🌍",
        date: "2025-09-15",
        content:
          "During the holiday season, tickets tend to sell out quickly. We advise our passengers to book at least 3 days in advance to secure seats.",
      },
    ];
    setNews(sampleNews);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">📰 Latest News</h1>

        {news.length === 0 ? (
          <p className="text-gray-500 text-center">No news available.</p>
        ) : (
          <div className="space-y-6">
            {news.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
              >
                <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
                <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                <p className="text-gray-700">{item.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
