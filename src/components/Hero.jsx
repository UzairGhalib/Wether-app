import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-[85vh] w-full flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-300 to-green-200 px-4 sm:px-6 lg:px-8">
      <div className="w-full sm:w-4/5 mx-auto">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 
                     text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-green-600 
                     drop-shadow-lg tracking-wide leading-snug"
        >
          Check the Weather Anytime, Anywhere.
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-base sm:text-lg max-w-2xl mx-auto mb-8 text-gray-800 px-2"
        >
          Get accurate, real-time weather updates for your city with a clean and modern interface.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <Link
            to="/weather"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold 
                       py-2 sm:py-3 px-4 sm:px-8 rounded-lg shadow-md transition text-sm sm:text-base"
          >
            Get Started, Search Your City
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
