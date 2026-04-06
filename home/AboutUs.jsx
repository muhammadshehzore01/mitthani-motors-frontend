"use client";

import { motion } from "framer-motion";
import { FaCarSide, FaCogs, FaBolt, FaRoad } from "react-icons/fa";

export default function AboutUs() {
  const features = [
    {
      icon: <FaCarSide className="text-cyan-400 text-3xl" />,
      title: "Precision Engineering",
      desc: "From detailing to full performance upgrades, we treat every car like a masterpiece of engineering.",
    },
    {
      icon: <FaCogs className="text-purple-400 text-3xl" />,
      title: "Innovative Modifications",
      desc: "Cutting-edge tools and custom fabrication ensure your car stands out on the road and track.",
    },
    {
      icon: <FaBolt className="text-pink-400 text-3xl" />,
      title: "High-Performance Tuning",
      desc: "Experience unmatched throttle response and peak horsepower through our expert ECU remaps.",
    },
    {
      icon: <FaRoad className="text-blue-400 text-3xl" />,
      title: "Passion in Motion",
      desc: "We live cars — every modification we make is powered by genuine passion and craftsmanship.",
    },
  ];

  return (
    <section className="relative py-28 overflow-hidden bg-gradient-to-b from-black via-neutral-950 to-black">
      {/* Background glow */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.2)_0%,transparent_70%)] blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-5xl sm:text-6xl font-display font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-400 drop-shadow-[0_0_25px_rgba(255,0,255,0.3)]"
        >
          About Your Brand
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-neutral-300 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
        >
          At <span className="text-cyan-400 font-semibold">Your Brand</span>, we redefine automotive excellence.
          Our experts push the limits of design, performance, and technology — turning your car into a statement of power and style.
        </motion.p>

        {/* Feature Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="group relative bg-gradient-to-b from-neutral-900/80 to-black/80 border border-white/10 rounded-2xl p-6 backdrop-blur-md hover:border-cyan-400/40 transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)]"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">{f.title}</h4>
                <p className="text-neutral-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Neon underline */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "6rem", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 mx-auto h-1 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-[0_0_25px_rgba(255,0,255,0.6)]"
        />
      </div>
    </section>
  );
}
