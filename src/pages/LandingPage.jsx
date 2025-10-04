import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // ✅ import motion
import Hero from "../components/Hero";
import About from "./About";
import Features from "./Features";
import Contact from "./Contact";

export default function LandingPage() {
  const [cities, setCities] = useState([]);
  const API_KEY = "991ade1735d66421e400f8997bacf3ee";

  const defaultCities = [
    "Islamabad",
    "Lahore",
    "Multan",
    "Swabi",
    "London",
    "Tokyo",
    "Paris",
  ];

  useEffect(() => {
    async function fetchWeather() {
      let data = [];
      for (let city of defaultCities) {
        try {
          let res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
          );
          let json = await res.json();
          if (json.cod === 200) {
            data.push(json);
          }
        } catch (error) {
          console.error("Error fetching weather:", error);
        }
      }
      setCities(data);
    }
    fetchWeather();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* Popular Cities */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
        className="py-16 bg-gradient-to-r from-blue-200 via-green-100 to-blue-100"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-800 mb-12 drop-shadow-sm">
          🌆 Popular Cities Weather
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto px-6">
          {cities.map((city, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true, amount: 0.2 }}
              className="backdrop-blur-md bg-white/60 shadow-lg rounded-2xl p-6 text-center border border-white/40 hover:shadow-2xl hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {city.name}, {city.sys.country}
              </h3>
              <p className="text-gray-700 italic capitalize">
                {city.weather[0].description}
              </p>
              <p className="text-4xl font-extrabold text-blue-600 mt-4 drop-shadow">
                {Math.round(city.main.temp)}°C
              </p>
            </motion.div>
          ))}
        </div>

        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 text-center"
        >
          <Link
            to="/weather"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold 
                       py-2 sm:py-3 px-4 sm:px-8 rounded-lg shadow-md transition text-sm sm:text-base"
          >
            🔍 Find Your City weather
          </Link>
        </motion.div>
      </motion.div>

      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <About />
      </motion.div>

      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <Features />
      </motion.div>

       
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <Contact />
      </motion.div>
    </div>
  );
}
