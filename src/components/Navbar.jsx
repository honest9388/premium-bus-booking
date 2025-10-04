import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, setUser } = useUser();
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    setUser(null);
    closeMenu();
    navigate("/login");
  };

  // ✅ Safely handle user first name
  const firstName = user?.name ? user.name.split(" ")[0] : "";

  return (
    <nav className="bg-blue-500 text-white shadow-lg relative z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wide">
          ZamRide
        </Link>

        {/* Menu Button */}
        <button
          onClick={toggleMenu}
          className="text-white text-3xl focus:outline-none"
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Background overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50"
          onClick={closeMenu}
        />
      )}

      {/* Dropdown Menu */}
      <div
        className={`absolute top-full right-4 mt-2 bg-white text-blue-700 rounded-xl shadow-lg w-60 transform transition-all duration-300 origin-top-right ${
          menuOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-4 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col text-left">
          <li>
            <Link
              to="/"
              onClick={closeMenu}
              className="block px-4 py-3 hover:bg-blue-100 rounded-t-xl"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/my-bookings"
              onClick={closeMenu}
              className="block px-4 py-3 hover:bg-blue-100"
            >
              My Bookings
            </Link>
          </li>

          {/* ✅ Admin link */}
          {user?.role === "admin" && (
            <li>
              <Link
                to="/admin"
                onClick={closeMenu}
                className="block px-4 py-3 hover:bg-blue-100"
              >
                Admin Dashboard
              </Link>
            </li>
          )}

          {!user && (
            <li>
              <Link
                to="/login"
                onClick={closeMenu}
                className="block px-4 py-3 hover:bg-blue-100"
              >
                Login / Sign Up
              </Link>
            </li>
          )}
          <li>
            <Link
              to="/news"
              onClick={closeMenu}
              className="block px-4 py-3 hover:bg-blue-100"
            >
              Latest News
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              onClick={closeMenu}
              className="block px-4 py-3 hover:bg-blue-100"
            >
              Contact
            </Link>
          </li>

          {user && (
            <>
              <li className="block px-4 py-3 text-gray-700 border-t border-gray-200">
                👋 Hello, {firstName || "User"}
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 hover:bg-red-100 text-red-600 rounded-b-xl"
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
