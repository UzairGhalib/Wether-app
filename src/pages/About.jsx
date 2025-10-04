import React from "react";
import { WiCloudy } from "react-icons/wi";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="py-20 px-6 md:px-12 text-center bg-gradient-to-r from-blue-200 via-green-100 to-blue-100">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-10 drop-shadow-sm flex items-center justify-center gap-3"
        >
          <WiCloudy className="text-blue-500 text-5xl" />
          About this App
        </motion.h2>

        {/* Points Section */}
        <ul className="text-lg text-gray-700 leading-relaxed space-y-6 text-left md:text-center">
          {[
            {
              icon: "📱",
              text: (
                <>
                  Built with a <strong>modern, responsive design</strong> that
                  works across all devices.
                </>
              ),
            },
            {
              icon: "🌐",
              text: (
                <>
                  Powered by <strong>OpenWeatherMap API</strong> to ensure
                  accuracy and reliability.
                </>
              ),
            },
            {
              icon: "🚀",
              text: (
                <>
                  Helps you <strong>stay prepared</strong> for your day, whether
                  it’s sunny, rainy, or snowy.
                </>
              ),
            },
          ].map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 * i }}
              className="flex items-start md:justify-center gap-3"
            >
              <span className="text-2xl">{item.icon}</span>
              <span>{item.text}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
