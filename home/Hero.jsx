"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getHomeHero } from "@/src/lib/api";
import Button from "@/src/components/ui/Button";
import Image from "next/image";

export default function UltraPremiumHero() {
  const [heroes, setHeroes] = useState([]);
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  // Fetch hero slides
  useEffect(() => {
    async function fetchHeroes() {
      try {
        const data = await getHomeHero();
        if (Array.isArray(data)) setHeroes(data);
      } catch (err) {
        console.error("Failed to fetch hero:", err);
      }
    }
    fetchHeroes();
  }, []);

  // Auto-slide with smooth fade
  useEffect(() => {
    if (heroes.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % heroes.length);
      }, 9000);
      return () => clearInterval(intervalRef.current);
    }
  }, [heroes]);

  const handleNext = () => setCurrent((p) => (p + 1) % heroes.length);
  const handlePrev = () => setCurrent((p) => (p - 1 + heroes.length) % heroes.length);

  if (!heroes.length) return null;
  const hero = heroes[current];

  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-black">
      {/* ----------------- Background Layers ----------------- */}
      <AnimatePresence mode="wait">
        <motion.div
          key={hero.id}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <Image
            src={hero.background_image_url || "/placeholder.png"}
            alt={hero.title || "Hero Image"}
            fill
            className="object-cover object-center brightness-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
          
          {/* Neon Particles */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: Math.random() * 2000 - 1000, y: Math.random() * 800 + 200, opacity: 0 }}
              animate={{ y: -2000, opacity: [0, 0.6, 0] }}
              transition={{
                duration: 12 + Math.random() * 6,
                repeat: Infinity,
                repeatDelay: Math.random() * 4,
                ease: "easeInOut",
              }}
              className="absolute w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 blur-xl"
            />
          ))}

          {/* Light Streaks */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`streak-${i}`}
              initial={{ x: -500, y: Math.random() * 800, opacity: 0 }}
              animate={{ x: 2000, opacity: [0, 0.3, 0] }}
              transition={{
                duration: 15 + Math.random() * 5,
                repeat: Infinity,
                repeatDelay: Math.random() * 3,
                ease: "easeInOut",
              }}
              className="absolute w-[2px] h-[150px] bg-gradient-to-t from-purple-500 to-cyan-400 opacity-30 blur-lg rounded-full"
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* ----------------- Content ----------------- */}
      <div className="relative z-10 text-center px-6 md:px-12 max-w-4xl">
        <motion.h1
          key={hero.title}
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-400 drop-shadow-neon"
          dangerouslySetInnerHTML={{ __html: hero.title }}
        />

        {hero.subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-6 text-neutral-300 text-lg md:text-xl"
          >
            {hero.subtitle}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1.2, type: "spring", stiffness: 70 }}
          className="flex justify-center gap-4 mt-10 flex-wrap"
        >
          {hero.cta_primary_text && (
            <Button
              as="a"
              href={hero.cta_primary_link || "#"}
              variant="gradient"
              size="lg"
              className="hover:shadow-neon transition-all duration-500"
            >
              {hero.cta_primary_text}
            </Button>
          )}
          {hero.cta_secondary_text && (
            <Button
              as="a"
              href={hero.cta_secondary_link || "#"}
              variant="outline"
              size="lg"
              className="hover:shadow-glow transition-all duration-500"
            >
              {hero.cta_secondary_text}
            </Button>
          )}
        </motion.div>
      </div>

      {/* ----------------- Slider Controls ----------------- */}
      {heroes.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl z-20"
          >
            ‹
          </button>
          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl z-20"
          >
            ›
          </button>

          <div className="absolute bottom-10 flex gap-3 z-20 justify-center w-full">
            {heroes.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  current === i
                    ? "bg-pink-400 scale-125 shadow-neon"
                    : "bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      )}

      {/* Neon Glow Reflection */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-pink-400/20 to-transparent blur-3xl pointer-events-none" />
    </section>
  );
}
