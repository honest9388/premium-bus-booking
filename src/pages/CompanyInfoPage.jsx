// src/pages/CompanyInfoPage.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function CompanyInfoPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.trip) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-700 text-xl">No company info available.</p>
      </div>
    );
  }

  const { trip } = state;

  // Static company data mapping
  const companyData = {
    "Juldan Motors": {
      rating: 4.5,
      policy:
        "Check-in closes 30 minutes before departure. Free Wi-Fi. AC Coaches. 20kg luggage limit. Snacks available onboard.",
      photos: [
        "company-images/Juldan-1.jpg",
        "company-images/Juldan.jpeg",
        "https://via.placeholder.com/400x200?text=Juldan+Bus+3",
      ],
    },
    "Likili": {
      rating: 4.3,
      policy:
        "Passengers must arrive 20 minutes before departure. Comfortable seating. 15kg luggage free. Extra luggage charged per kg.",
      photos: [
        "company-images/Likili-1.jpg",
        "company-images/Likili.jpeg",
      ],
    },
    "Power Tools": {
      rating: 4.1,
      policy:
        "Arrive early for security checks. Buses have AC and entertainment screens. 20kg luggage allowance.",
      photos: [
        "company-images/PowerToolsBus-1.jpg",
        "company-images/PowerToolsBus.jpeg",
      ],
    },
    "Jonda Bus": {
      rating: 4.0,
      policy:
        "Buses leave on time. 18kg luggage free. Drinks and snacks can be purchased onboard.",
      photos: [
        "company-images/Jonda.jpeg",
        "company-images/Jonda-1.jpeg",
      ],
    },
    "Euro Africa Bus Services": {
      rating: 4.4,
      policy:
        "Check-in closes 25 minutes before departure. Luxury coaches. Wi-Fi and charging ports available.",
      photos: [
        "company-images/EuroAfrica.jpeg",
        "company-images/EuroAfrica-1.jpeg",
        "https://via.placeholder.com/400x200?text=EuroAfrica+Bus+3",
      ],
    },
    "UBZ (United Bus Company Zambia)": {
      rating: 4.0,
      policy:
        "Affordable national travel. 15kg luggage free. No smoking on board.",
      photos: [
        "company-images/UBZ.webp",
        "company-images/UBZ.webp",
      ],
    },
    "Euro Coach": {
      rating: 4.2,
      policy:
        "Premium travel experience. 25kg luggage free. Complimentary water included.",
      photos: [
        "company-images/Coaches.jpeg",
        "company-images/Coaches-1.jpeg",
      ],
    },
  };

  // Fallback to default data if company not in mapping
  const selectedCompany = companyData[trip.company] || {
    rating: trip.rating || 4.0,
    policy:
      trip.policy ||
      "Standard travel policy applies. Arrive 20 minutes before departure.",
    photos: trip.photos || [
      "https://via.placeholder.com/400x200?text=Default+Bus+1",
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            About {trip.company}
          </h1>
          <p className="text-xl text-yellow-500 font-semibold">
            ⭐ {selectedCompany.rating} / 5.0
          </p>
        </div>

        {/* Policy Section */}
        <section className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Company Policy</h2>
          <p className="text-gray-700">{selectedCompany.policy}</p>
        </section>

        {/* Photos Section */}
        <section className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Photos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {selectedCompany.photos.map((photo, idx) => (
              <img
                key={idx}
                src={photo}
                alt={`${trip.company} ${idx + 1}`}
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
            ))}
          </div>
        </section>

        {/* Back Button */}
        <div className="text-center mt-8">
          <button
            onClick={() => navigate(-1)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-full shadow-md transition"
          >
            Back to Seat Selection
          </button>
        </div>
      </div>
    </div>
  );
}
