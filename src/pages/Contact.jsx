import React from "react";
 import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="py-28 px-6 md:px-12 bg-gradient-to-r from-blue-200 via-green-100 to-blue-100 min-h-[90vh]">
      <div className="max-w-3xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-12 drop-shadow-sm flex items-center justify-center gap-3"
        >
          <div className="text-blue-500 text-5xl" />
          Contact Us
        </motion.h2>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="space-y-6 bg-white/50 backdrop-blur-md p-10 rounded-2xl shadow-md"
        >
          <motion.input
            type="text"
            placeholder="Your Name"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="w-full px-4 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <motion.input
            type="email"
            placeholder="Your Email"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="w-full px-4 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <motion.textarea
            placeholder="Your Message"
            rows="5"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="w-full px-4 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          ></motion.textarea>
          <motion.button
            type="submit"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-6 sm:px-8 rounded-lg shadow-md transition text-sm sm:text-base w-full sm:w-auto"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
}
