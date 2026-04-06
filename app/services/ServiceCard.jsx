"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/src/components/ui/Button";
import { getMediaUrl } from "@/src/lib/media";

/**
 * ServiceCard Component
 * Props:
 *  - service: service object from API
 *  - index: optional, for staggered animations
 *  - onBook: function, called when "Book" button is clicked
 */
export default function ServiceCard({ service, index = 0, onBook }) {
  const imageUrl = getMediaUrl(service.images?.[0]?.image_url);

  // Hover animation
  const hoverMotion = {
    scale: 1.05,
    rotateX: 4,
    rotateY: -4,
    transition: { type: "spring", stiffness: 180, damping: 14 },
  };

  // Initial card animation
  const cardMotion = {
    initial: { opacity: 0, y: 50, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.7, delay: index * 0.1, ease: "easeOut" },
  };

  return (
    <motion.div
      {...cardMotion}
      whileHover={hoverMotion}
      className="group relative rounded-[2.5rem] overflow-hidden border border-white/20 shadow-[0_0_40px_rgba(0,255,255,0.15)] transition-all duration-500"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.05))",
        backdropFilter: "blur(18px)",
      }}
    >
      {/* IMAGE */}
      <div className="relative w-full h-64 overflow-hidden rounded-t-[2.5rem]">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <Image
            src={imageUrl || "/placeholder.png"}
            alt={service.name || "Service image"}
            fill
            unoptimized
            priority={index < 3}
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </motion.div>

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-transparent z-10" />

        {/* Featured Badge */}
        {service.featured && (
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="absolute top-4 left-4 z-20 text-xs font-bold tracking-wide bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 text-black px-3 py-1 rounded-full shadow-neon"
          >
            FEATURED
          </motion.span>
        )}
      </div>

      {/* CONTENT */}
      <div className="relative z-10 p-6 space-y-3">
        <motion.h3 className="text-xl font-display font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300">
          {service.name}
        </motion.h3>

        <p className="text-sm text-neutral-300 leading-relaxed line-clamp-3">
          {service.short_description || service.description || "No description available."}
        </p>

        {/* Price & Actions */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-cyan-400 font-semibold text-lg">
              Rs {service.price?.toLocaleString("en-PK")}
            </span>
          </div>

          <div className="flex gap-3">
            <Link href={`/services/${service.slug}`}>
              <Button variant="outline" className="px-4 py-2 text-sm">
                Details
              </Button>
            </Link>
            <Button
              onClick={() => onBook?.(service)} // ✅ Book button wired
              variant="gradient"
              className="px-4 py-2 text-sm"
            >
              Book
            </Button>
          </div>
        </div>

        {/* Quick Info Badges */}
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
        </div>
      </div>

      {/* Neon Glow Pulse */}
      <motion.div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-magenta-400/20 blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
      <motion.div className="absolute inset-0 rounded-[2.5rem] ring-1 ring-white/10 shadow-[0_0_60px_rgba(255,255,255,0.15)] animate-pulse pointer-events-none" />
    </motion.div>
  );
}
