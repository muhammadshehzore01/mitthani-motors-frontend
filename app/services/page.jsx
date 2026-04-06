"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { getServices } from "@/src/lib/api";
import { getMediaUrl } from "@/src/lib/media";
import Button from "@/src/components/ui/Button";
import BookingModal from "./BookingModal";

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [particlePositions, setParticlePositions] = useState([]);

  // Fetch services
  useEffect(() => {
    async function fetchServices() {
      try {
        const data = await getServices();
        setServices(data);
      } catch (err) {
        console.error("Failed to fetch services:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  // Floating particles positions
  useEffect(() => {
    const positions = Array.from({ length: 25 }).map(() => ({
      x: Math.random() * 2000 - 1000,
      y: Math.random() * 1200 + 200,
      size: 2 + Math.random() * 3,
      duration: 10 + Math.random() * 5,
      delay: Math.random() * 5,
    }));
    setParticlePositions(positions);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl">
        Loading services...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white px-6 py-24 relative overflow-hidden">
      {/* Floating particles */}
      {particlePositions.map((p, i) => (
        <motion.div
          key={i}
          initial={{ x: p.x, y: p.y, opacity: 0 }}
          animate={{ y: -2000, opacity: [0, 0.5, 0] }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            repeatDelay: p.delay,
            ease: "easeInOut",
          }}
          className={`absolute w-${p.size} h-${p.size} rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 blur-lg opacity-40 pointer-events-none`}
        />
      ))}

      <h1 className="text-5xl font-display font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 drop-shadow-neon">
        Our Premium Services
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {services.map((service, index) => {
          const imageUrl = getMediaUrl(service.images?.[0]?.image_url);
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 3, rotateX: -2 }}
              className="relative group bg-black/30 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,255,255,0.15)]"
            >
              {/* Animated gradient border */}
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 opacity-60 blur-xl animate-gradient-x pointer-events-none" />

              {/* Service Image */}
              <div className="relative w-full h-64 overflow-hidden rounded-t-3xl">
                <img
                  src={imageUrl || "/placeholder.png"}
                  alt={service.name}
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-110"
                />
                {service.featured && (
                  <span className="absolute top-4 left-4 text-xs font-bold tracking-wide bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 text-black px-3 py-1 rounded-full shadow-neon z-10">
                    FEATURED
                  </span>
                )}
              </div>

              {/* Service Info */}
              <div className="p-6 space-y-3 relative z-10">
                <h3 className="text-xl font-display font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300">
                  {service.name}
                </h3>

                <p className="text-sm text-neutral-300 leading-relaxed line-clamp-3">
                  {service.short_description || service.description || "No description available."}
                </p>

                <div className="flex flex-wrap gap-2 mt-2">
                  {service.duration && (
                    <span className="bg-cyan-400/20 text-cyan-400 text-xs px-2 py-1 rounded-full">
                      {service.duration}
                    </span>
                  )}
                  {service.level && (
                    <span className="bg-purple-400/20 text-purple-400 text-xs px-2 py-1 rounded-full">
                      {service.level}
                    </span>
                  )}
                  {service.price && (
                    <span className="bg-gradient-to-r from-cyan-400 to-purple-500 text-black text-xs px-2 py-1 rounded-full font-semibold">
                      Rs {service.price.toLocaleString("en-PK")}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-4">
                  <Button
                    onClick={() => {
                      setSelectedService(service);
                      setBookingOpen(true);
                    }}
                    variant="gradient"
                    className="flex-1 py-3 font-semibold shadow-neon hover:shadow-[0_0_40px_cyan] transition-all duration-500"
                  >
                    Book Now
                  </Button>

                  <Link href={`/services/${service.slug}`} className="flex-1">
                    <Button
                      variant="outline"
                      className="w-full py-3 font-semibold text-white border-white/30 hover:text-cyan-400 hover:border-cyan-400 transition-all duration-500"
                    >
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        prefillService={selectedService}
      />
    </main>
  );
}
