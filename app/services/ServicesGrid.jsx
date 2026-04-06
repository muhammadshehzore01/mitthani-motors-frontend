"use client";

import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";

export default function ServiceGrid({ services = [], title = "Our Premium Services" }) {
  // Animation Variants for Staggered Cards
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative py-20 bg-gradient-to-b from-surface/50 via-black/70 to-surface/50">
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,180,0.06),transparent_70%)] blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={sectionVariants}
        className="container mx-auto relative z-10 px-6 lg:px-12"
      >
        {/* Section Title */}
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight"
          >
            {title}
          </motion.h2>
          <p className="text-neutral-400 mt-3 max-w-2xl mx-auto">
            Upgrade your car with our expertly crafted modification and detailing services.
          </p>
        </div>

        {/* Grid of Service Cards */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {services.length > 0 ? (
            services.map((service, index) => (
              <motion.div
                key={service.id || index}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                <ServiceCard service={service} index={index} />
              </motion.div>
            ))
          ) : (
            <p className="text-neutral-400 text-center col-span-full">
              No services found.
            </p>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
