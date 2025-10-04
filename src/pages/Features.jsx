import React from "react";
import { motion } from "framer-motion";
import { WiDaySunny, WiCloudy, WiStrongWind, WiThermometer } from "react-icons/wi";

export default function Features() {
  const features = [
    {
      icon: <WiDaySunny className="text-5xl text-yellow-400 mb-4" />,
      title: "Real-Time Weather",
      desc: "Instant updates from the OpenWeather API for your location.",
    },
    {
      icon: <WiCloudy className="text-5xl text-blue-400 mb-4" />,
      title: "Popular Cities",
      desc: "Quickly check the weather in major cities worldwide.",
    },
    {
      icon: <WiThermometer className="text-5xl text-orange-400 mb-4" />,
      title: "User-Friendly UI",
      desc: "A clean, modern, and fully responsive interface for everyone.",
    },
    {
      icon: <WiStrongWind className="text-5xl text-green-500 mb-4" />,
      title: "Accurate Forecast",
      desc: "Details on temperature, humidity, and wind in metric units.",
    },
  ];

  return (
    <div className="py-20 px-6 md:px-12 text-center bg-gradient-to-r from-blue-50 via-green-50 to-blue-50">
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-12 drop-shadow-sm flex items-center justify-center gap-3">
        <WiDaySunny className="text-yellow-400 text-5xl" />
        Features
      </h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
            className="bg-gradient-to-br from-yellow-100 via-blue-100 to-green-100 
                       p-8 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 
                       transition duration-300 flex flex-col items-center"
          >
            {f.icon}
            <h3 className="text-xl font-bold text-gray-800 mb-3">{f.title}</h3>
            <p className="text-gray-700 text-sm leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
