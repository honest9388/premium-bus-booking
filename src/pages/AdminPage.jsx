import React, { useEffect, useState } from "react";
import axios from "axios";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

export default function AdminPage() {
  const { user, token } = useUser();
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/admin-login");
      return;
    }
    fetchAll();
  }, [user, token]);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const headers = { Authorization: `Bearer ${token}` };
      const [tRes, bRes, trRes] = await Promise.all([
        axios.get("http://localhost:5000/api/admin/trips", { headers }),
        axios.get("http://localhost:5000/api/admin/bookings", { headers }),
        axios.get("http://localhost:5000/api/admin/transactions", { headers }),
      ]);
      setTrips(tRes.data);
      setBookings(bRes.data);
      setTransactions(trRes.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch admin data.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    const form = e.target;
    const payload = {
      route_id: form.route_id.value,
      date: form.date.value,
      departure_time: form.departure_time.value,
      price: Number(form.price.value),
      total_seats: Number(form.total_seats.value || 50),
    };
    try {
      await axios.post("http://localhost:5000/api/admin/trips", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchAll();
      form.reset();
      alert("Trip created");
    } catch (err) {
      console.error(err);
      alert("Failed to create trip");
    }
  };

  const handleDeleteTrip = async (id) => {
    if (!confirm("Delete this trip?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/trips/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchAll();
    } catch (err) {
      console.error(err);
      alert("Failed to delete trip");
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      {loading && <p>Loading...</p>}

      {/* Create Trip */}
      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Create Trip</h2>
        <form
          onSubmit={handleCreateTrip}
          className="grid grid-cols-1 md:grid-cols-3 gap-2"
        >
          <input
            name="route_id"
            placeholder="Route ID"
            required
            className="p-2 border rounded"
          />
          <input
            name="date"
            type="date"
            required
            className="p-2 border rounded"
          />
          <input
            name="departure_time"
            type="time"
            required
            className="p-2 border rounded"
          />
          <input
            name="price"
            type="number"
            step="0.01"
            placeholder="Price"
            required
            className="p-2 border rounded"
          />
          <input
            name="total_seats"
            type="number"
            placeholder="Total Seats"
            className="p-2 border rounded"
          />
          <button className="bg-blue-600 text-white p-2 rounded">Create</button>
        </form>
      </section>

      {/* Trips */}
      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Trips</h2>
        <table className="w-full text-left">
          <thead>
            <tr>
              <th>ID</th>
              <th>Route</th>
              <th>Date</th>
              <th>Departure</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {trips.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.origin} → {t.destination}</td>
                <td>{t.date?.slice(0, 10)}</td>
                <td>{t.departure_time}</td>
                <td>K{t.price}</td>
                <td>
                  <button
                    className="text-red-600"
                    onClick={() => handleDeleteTrip(t.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Bookings */}
      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Recent Bookings</h2>
        <ul>
          {bookings.map((b) => (
            <li key={b.id} className="mb-2 p-2 border rounded">
              Booking #{b.id} — Trip {b.trip_id} — Seats: {b.seats} — Total: K{b.total_price}
              <div>
                Passengers: {(() => {
                  try {
                    const passengers = typeof b.passengers === "string" ? JSON.parse(b.passengers) : b.passengers;
                    return passengers?.map((p) => p.passenger_name).join(", ");
                  } catch {
                    return "N/A";
                  }
                })()}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Transactions */}
      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Transactions</h2>
        <ul>
          {transactions.map((tx) => (
            <li key={tx.id} className="mb-2 p-2 border rounded">
              #{tx.id} — Booking {tx.booking_id} — Amount: K{tx.amount} — {tx.status}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
