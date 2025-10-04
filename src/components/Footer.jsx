import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Footer() {
  const linkVariants = {
    hover: { y: -2, color: "#facc15", transition: { duration: 0.3 } },
  };

  const iconVariants = {
    hover: { y: -3, color: "#facc15", transition: { duration: 0.3 } },
  };

  return (
    <footer className="relative bg-gradient-to-r from-blue-600 to-green-500 text-gray-200 py-10 px-6 md:px-12">
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo & Info */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-white">
            WeatherApp
          </h2>
          <p className="text-gray-300 text-sm font-medium">
            Real-time weather updates for any city. Stay prepared, stay safe.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-white">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {["Home", "Weather", "About", "Features", "Contact"].map((item) => (
              <motion.li key={item} variants={linkVariants} whileHover="hover">
                <Link
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="transition font-medium text-gray-200 hover:text-yellow-400"
                >
                  {item}
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-white">
            Follow Us
          </h3>
          <div className="flex justify-center md:justify-start gap-4">
            {[FaFacebookF, FaTwitter, FaInstagram, FaGithub].map((Icon, idx) => (
              <motion.a
                key={idx}
                href="#"
                variants={iconVariants}
                whileHover="hover"
                className="text-gray-300 hover:text-yellow-400"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-black-400 text-black text-sm font-medium">
        © {new Date().getFullYear()} WeatherApp. All rights reserved,developed by Uzair Ghalib
      </div>
    </footer>
  );
}
