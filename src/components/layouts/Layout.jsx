import React from "react";
import { Link } from "react-router-dom";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-md">
        <div className="container mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold">
            <Link to="/">ZambiaRide</Link>
          </h1>
          <nav className="space-x-6">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <Link to="/bookings" className="hover:underline">
              My Bookings
            </Link>
            <Link to="/profile" className="hover:underline">
              Profile
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-6 py-6">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 text-center py-4 mt-6">
        <p>© {new Date().getFullYear()} ZambiaRide. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
