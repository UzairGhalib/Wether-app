import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-green-500 shadow-lg fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Heading */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-white"
        >
          🌤️ WeatherApp
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6 text-white font-medium">
          <Link
            to="/"
            className="hover:text-yellow-300 hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            Home
          </Link>
          <Link
            to="/weather"
            className="hover:text-yellow-300 hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            Weather
          </Link>
          <Link
            to="/about"
            className="hover:text-yellow-300 hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            About
          </Link>
          <Link
            to="/features"
            className="hover:text-yellow-300 hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            Features
          </Link>
          <Link
            to="/contact"
            className="hover:text-yellow-300 hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white text-2xl focus:outline-none"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-r from-blue-600 to-green-500 px-6 py-4 space-y-4 text-white font-medium">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block hover:text-yellow-300 hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            Home
          </Link>
          <Link
            to="/weather"
            onClick={() => setIsOpen(false)}
            className="block hover:text-yellow-300 hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            Weather
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="block hover:text-yellow-300 hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            About
          </Link>
          <Link
            to="/features"
            onClick={() => setIsOpen(false)}
            className="block hover:text-yellow-300 hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            Features
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block hover:text-yellow-300 hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
