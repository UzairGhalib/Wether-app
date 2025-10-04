import React, { useState } from "react";
import { FaSearch, FaTemperatureHigh, FaTint, FaWind, FaMapMarkerAlt, FaSun, FaMoon, FaThermometerHalf, FaCompressArrowsAlt } from "react-icons/fa";
import { motion } from "framer-motion";

export default function WeatherPage() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "991ade1735d66421e400f8997bacf3ee";

  const getWeatherInfo = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    try {
      let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let data = await response.json();

      if (data.cod === "404") {
        setError("❌ City not found");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      setError("⚠️ Could not fetch weather. Try again later.");
      setWeather(null);
    }
    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    getWeatherInfo();
    setCity("");
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="bg-gradient-to-r from-blue-200 via-green-100 to-blue-100 min-h-screen pt-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-center text-gray-800 mb-8 drop-shadow-sm"
        >
          🌤️ Weather Dashboard
        </motion.h1>

        {/* Search */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center border border-gray-300 rounded-2xl overflow-hidden shadow-md mb-6"
        >
          <FaSearch className="text-gray-500 ml-3" />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
            className="flex-1 px-3 py-2 focus:outline-none text-gray-700"
            required
          />
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-4 py-2 flex items-center gap-2 transition rounded-r-lg"
          >
            <FaMapMarkerAlt /> Search
          </button>
        </motion.form>

        {/* Error */}
        {error && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-center mt-4 font-medium">
            {error}
          </motion.p>
        )}

        {/* Loading */}
        {loading && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gray-600 text-center mt-4">
            Loading...
          </motion.p>
        )}

        {/* Weather Result */}
        {weather && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mt-8 text-center"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {weather.name}, {weather.sys.country}
            </h2>
            <p className="text-lg capitalize text-gray-600 mb-6">{weather.weather[0].description}</p>

            {/* Main weather cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Temperature */}
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(0,0,0,0.2)" }}
                className="flex flex-col items-center p-6 rounded-2xl bg-gradient-to-br from-yellow-100 via-blue-100 to-green-100 shadow-md transition"
              >
                <FaTemperatureHigh className="text-orange-500 text-3xl" />
                <span className="mt-2 text-xl font-bold">{Math.round(weather.main.temp)}°C</span>
                <small className="text-gray-500">Temperature</small>
                <p className="text-gray-600 text-sm mt-1">Current temperature in your city.</p>
              </motion.div>

              {/* Feels Like */}
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(0,0,0,0.2)" }}
                className="flex flex-col items-center p-6 rounded-2xl bg-gradient-to-br from-green-100 via-blue-100 to-yellow-100 shadow-md transition"
              >
                <FaThermometerHalf className="text-red-500 text-3xl" />
                <span className="mt-2 text-xl font-bold">{Math.round(weather.main.feels_like)}°C</span>
                <small className="text-gray-500">Feels Like</small>
                <p className="text-gray-600 text-sm mt-1">How it actually feels outside.</p>
              </motion.div>

              {/* Humidity */}
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(0,0,0,0.2)" }}
                className="flex flex-col items-center p-6 rounded-2xl bg-gradient-to-br from-blue-100 via-green-100 to-yellow-100 shadow-md transition"
              >
                <FaTint className="text-blue-500 text-3xl" />
                <span className="mt-2 text-xl font-bold">{weather.main.humidity}%</span>
                <small className="text-gray-500">Humidity</small>
                <p className="text-gray-600 text-sm mt-1">Moisture in the air right now.</p>
              </motion.div>

              {/* Wind */}
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(0,0,0,0.2)" }}
                className="flex flex-col items-center p-6 rounded-2xl bg-gradient-to-br from-yellow-100 via-blue-100 to-green-100 shadow-md transition"
              >
                <FaWind className="text-green-600 text-3xl" />
                <span className="mt-2 text-xl font-bold">{weather.wind.speed} m/s</span>
                <small className="text-gray-500">Wind Speed</small>
                <p className="text-gray-600 text-sm mt-1">Current wind speed in meters/sec.</p>
              </motion.div>

              {/* Pressure */}
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(0,0,0,0.2)" }}
                className="flex flex-col items-center p-6 rounded-2xl bg-gradient-to-br from-green-100 via-blue-100 to-yellow-100 shadow-md transition"
              >
                <FaCompressArrowsAlt className="text-purple-500 text-3xl" />
                <span className="mt-2 text-xl font-bold">{weather.main.pressure} hPa</span>
                <small className="text-gray-500">Pressure</small>
                <p className="text-gray-600 text-sm mt-1">Air pressure at your location.</p>
              </motion.div>

              {/* Sunrise */}
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(0,0,0,0.2)" }}
                className="flex flex-col items-center p-6 rounded-2xl bg-gradient-to-br from-blue-100 via-green-100 to-yellow-100 shadow-md transition"
              >
                <FaSun className="text-yellow-400 text-3xl" />
                <span className="mt-2 text-xl font-bold">{formatTime(weather.sys.sunrise)}</span>
                <small className="text-gray-500">Sunrise</small>
                <p className="text-gray-600 text-sm mt-1">Time of sunrise in your city.</p>
              </motion.div>

              {/* Sunset */}
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(0,0,0,0.2)" }}
                className="flex flex-col items-center p-6 rounded-2xl bg-gradient-to-br from-yellow-100 via-blue-100 to-green-100 shadow-md transition"
              >
                <FaMoon className="text-gray-700 text-3xl" />
                <span className="mt-2 text-xl font-bold">{formatTime(weather.sys.sunset)}</span>
                <small className="text-gray-500">Sunset</small>
                <p className="text-gray-600 text-sm mt-1">Time of sunset in your city.</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
