"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

import { getHomeHero, getProducts, getServices } from "@/src/lib/api";
import ProductCard from "./products/ProductCard";
import ServiceCard from "./services/ServiceCard";
import Button from "@/src/components/ui/Button";
import BookingModal from "./services/BookingModal";

// ---------------- FUTURE SECTIONS ----------------
import AboutUs from "../home/AboutUs";
import ContactForm from "../home/ContactForm";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [heroes, setHeroes] = useState([]);
  const [current, setCurrent] = useState(0);
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8);
  const [particles, setParticles] = useState([]);
  const [stars, setStars] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const intervalRef = useRef(null);

  // ---------------- FETCH DATA ----------------
  useEffect(() => {
    async function loadData() {
      try {
        const [heroData, prodData, servData] = await Promise.all([
          getHomeHero(),
          getProducts(),
          getServices(),
        ]);
        if (Array.isArray(heroData)) setHeroes(heroData);
        setProducts(Array.isArray(prodData) ? prodData : prodData.results || []);
        setServices(Array.isArray(servData) ? servData : servData.results || []);
      } catch (err) {
        console.error("Home data load failed:", err);
      }
    }
    loadData();
  }, []);

  // ---------------- HERO AUTO SLIDE ----------------
  useEffect(() => {
    if (heroes.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % heroes.length);
      }, 9000);
      return () => clearInterval(intervalRef.current);
    }
  }, [heroes]);

  // ---------------- PARTICLES & STARS ----------------
  useEffect(() => {
    const particlePos = Array.from({ length: 30 }).map(() => ({
      x: Math.random() * 2000 - 1000,
      y: Math.random() * 800 + 200,
      duration: 12 + Math.random() * 6,
      delay: Math.random() * 4,
    }));
    const starPos = Array.from({ length: 15 }).map(() => ({
      x: Math.random() * 2000 - 1000,
      y: Math.random() * 600 + 100,
      duration: 10 + Math.random() * 6,
      delay: Math.random() * 3,
    }));
    setParticles(particlePos);
    setStars(starPos);
  }, []);

  // ---------------- BOOKING HANDLERS ----------------
  const handleBookService = (service) => {
    setSelectedService(service);
    setIsBookingOpen(true);
  };
  const closeBookingModal = () => {
    setSelectedService(null);
    setIsBookingOpen(false);
  };

  const hero = heroes[current] || {};
  const featured = products.filter((p) => p.featured).slice(0, visibleCount);

  const handleNext = () => setCurrent((p) => (p + 1) % heroes.length);
  const handlePrev = () => setCurrent((p) => (p - 1 + heroes.length) % heroes.length);

  const testimonials = [
    { id: 1, name: "Ali R.", text: "Top quality parts and insane attention to detail." },
    { id: 2, name: "Ayesha K.", text: "Fast shipping and the fitment guide saved my build!" },
    { id: 3, name: "Bilal S.", text: "Feels like a new car after upgrading suspension. 10/10!" },
  ];

  return (
    <main className="min-h-screen bg-gradient-hero text-gray-100 overflow-hidden">

      {/* ---------------- HERO ---------------- */}
      {hero && (
        <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-black">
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

              {particles.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ x: p.x, y: p.y, opacity: 0 }}
                  animate={{ y: -2000, opacity: [0, 0.6, 0] }}
                  transition={{ duration: p.duration, repeat: Infinity, repeatDelay: p.delay, ease: "easeInOut" }}
                  className="absolute w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 blur-xl"
                />
              ))}

              {stars.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ x: s.x, y: s.y, opacity: 0 }}
                  animate={{ y: -2000, opacity: [0, 0.8, 0] }}
                  transition={{ duration: s.duration, repeat: Infinity, repeatDelay: s.delay, ease: "easeInOut" }}
                  className="absolute w-1.5 h-1.5 rounded-full bg-white/70 blur-sm"
                />
              ))}
            </motion.div>
          </AnimatePresence>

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
                <Button as="a" href={hero.cta_primary_link || "#"} variant="gradient" size="lg" className="hover:shadow-neon transition-all duration-500">
                  {hero.cta_primary_text}
                </Button>
              )}
              {hero.cta_secondary_text && (
                <Button as="a" href={hero.cta_secondary_link || "#"} variant="outline" size="lg" className="hover:shadow-glow transition-all duration-500">
                  {hero.cta_secondary_text}
                </Button>
              )}
            </motion.div>
          </div>

          {heroes.length > 1 && (
            <>
              <button onClick={handlePrev} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl z-20">‹</button>
              <button onClick={handleNext} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl z-20">›</button>
              <div className="absolute bottom-10 flex gap-3 z-20 justify-center w-full">
                {heroes.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-3 h-3 rounded-full transition-all ${current === i ? "bg-pink-400 scale-125 shadow-neon" : "bg-white/40 hover:bg-white/70"}`}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* ---------------- FEATURED PRODUCTS ---------------- */}
      {/* ---------------- FEATURED PRODUCTS ---------------- */}
      <section className="relative py-28 bg-gradient-to-b from-neutral-950 via-neutral-900 to-black overflow-hidden">
        {/* Animated background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-600/10 to-pink-500/10 blur-3xl animate-pulse opacity-50" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Section Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-4xl sm:text-5xl font-display font-bold text-center mb-5 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 drop-shadow-[0_0_15px_rgba(255,0,255,0.3)]"
          >
            🚗 Featured Products
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center text-neutral-400 mb-14 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
          >
            Discover the future of automotive perfection — hand-picked, high-performance accessories designed to elevate your style, power, and precision. Every product is engineered for enthusiasts who demand more from their ride.
          </motion.p>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {featured.slice(0, visibleCount).map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: "easeOut" }}
                className="hover:scale-[1.03] transition-transform duration-300"
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleCount < featured.length && (
            <div className="flex justify-center mt-16">
              <Button
                onClick={() => setVisibleCount((s) => s + 6)}
                variant="outline"
                className="relative px-10 py-3 text-base font-semibold rounded-full border border-cyan-400/70 text-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_15px_rgba(0,255,255,0.4)] transition-all duration-300 overflow-hidden group"
              >
                <span className="relative z-10">Load More</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-600/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </div>
          )}
        </div>

        {/* Bottom glow divider */}
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
      </section>


      {/* ---------------- RELATED SERVICES ---------------- */}
      <section className="relative py-24 bg-gradient-to-b from-white/5 via-white/10 to-white/5 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6 z-10">
          <h3 className="text-4xl font-display font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 drop-shadow-neon">
            🔧 Related Services
          </h3>
          <p className="text-center text-neutral-400 mb-10 text-lg sm:text-xl max-w-3xl mx-auto">
            From precision tuning to full custom modifications, our professional services elevate your car’s performance and style. Book with confidence and transform your vehicle today.
          </p>
          {services.length === 0 ? (
            <div className="text-center text-neutral-500 py-10">No related services found.</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {services.slice(0, 6).map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.07 }}
                >
                  <ServiceCard service={service} index={i} onBook={handleBookService} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------------- ABOUT US ---------------- */}
      <AboutUs />

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="relative py-24 bg-gradient-to-b from-white/5 via-white/10 to-white/5 overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-6 z-10">
          <h3 className="text-4xl font-display font-bold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 drop-shadow-neon">
            What Enthusiasts Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="relative p-8 rounded-3xl bg-gradient-to-b from-white/5 to-white/10 shadow-[0_0_40px_rgba(255,255,255,0.08)] hover:shadow-[0_0_60px_rgba(255,255,255,0.15)] transition-all duration-500"
              >
                <p className="text-white/80 italic mb-4 text-lg">“{t.text}”</p>
                <div className="font-bold text-accent-400 text-lg">{t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CONTACT FORM ---------------- */}
      <ContactForm />

      {/* ---------------- NEWSLETTER ---------------- */}
      <section className="py-20 text-center">
        <h3 className="text-3xl font-bold mb-4">Get Exclusive Drops & Build Guides</h3>
        <p className="text-neutral-400 mb-8">Join our newsletter for updates, tuning tips & special discounts.</p>
        <form className="flex flex-col sm:flex-row gap-3 justify-center px-6 max-w-xl mx-auto">
          <input type="email" required placeholder="you@domain.com" className="px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-900 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 w-full" />
          <button type="submit" className="btn-primary px-8 py-3">Subscribe</button>
        </form>
      </section>

      {/* ---------------- BOOKING MODAL ---------------- */}
      <BookingModal open={isBookingOpen} onClose={closeBookingModal} prefillService={selectedService} />
    </main>
  );
}
