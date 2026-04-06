"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { getService } from "@/src/lib/api";
import { getMediaUrl } from "@/src/lib/media";
import Button from "@/src/components/ui/Button";
import BookingModal from "../BookingModal";

gsap.registerPlugin(ScrollTrigger);

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);
  const heroRef = useRef(null);
  const [particles, setParticles] = useState([]);

  // Fetch Service
  useEffect(() => {
    async function loadService() {
      try {
        const data = await getService(slug);
        setService(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadService();
  }, [slug]);

  // Hero Parallax
  useEffect(() => {
    if (!heroRef.current) return;
    const el = heroRef.current;
    gsap.fromTo(
      el.querySelector(".hero-bg"),
      { scale: 1.1 },
      {
        scale: 1.25,
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  }, [service]);

  // Particles
  useEffect(() => {
    setParticles(
      Array.from({ length: 30 }).map(() => ({
        x: Math.random() * 2000 - 1000,
        y: 600 + Math.random() * 200,
        size: 1 + Math.random() * 3,
        duration: 10 + Math.random() * 8,
        delay: Math.random() * 5,
        color: `hsl(${Math.random() * 360}, 80%, 70%)`,
      }))
    );
  }, []);

  if (loading || !service) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl">
        Loading service details...
      </div>
    );
  }

  const imageUrl = getMediaUrl(service.images?.[0]?.image_url);

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white overflow-x-hidden">
      {/* ---------------- HERO ---------------- */}
      <section ref={heroRef} className="relative h-[80vh] w-full overflow-hidden">
        <motion.div
          className="hero-bg absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${imageUrl || "/placeholder.png"})` }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
        />

        {/* Neon particles */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            initial={{ x: p.x, y: p.y, scale: 0 }}
            animate={{ y: -200, scale: 1, opacity: [0, 1, 0] }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              repeatDelay: p.delay,
              ease: "easeInOut",
            }}
            className="absolute rounded-full blur-xl"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
            }}
          />
        ))}
      </section>

      {/* ---------------- SERVICE INFO PANEL ---------------- */}
      <section className="relative z-10 -mt-32 px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-black/40 backdrop-blur-2xl p-10 rounded-3xl border border-white/10 shadow-[0_0_60px_rgba(0,255,255,0.15)] flex flex-col md:flex-row gap-10"
        >
          {/* Left Panel: Details */}
          <div className="flex-1 space-y-6">
            <h1 className="text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 drop-shadow-neon">
              {service.name}
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              {service.long_description || service.description || "No details available."}
            </p>
            <div className="flex flex-wrap gap-4">
              {service.duration && (
                <span className="bg-cyan-400/20 text-cyan-400 text-xs px-3 py-1 rounded-full">
                  Duration: {service.duration}
                </span>
              )}
              {service.level && (
                <span className="bg-purple-400/20 text-purple-400 text-xs px-3 py-1 rounded-full">
                  Level: {service.level}
                </span>
              )}
              {service.price && (
                <span className="bg-gradient-to-r from-cyan-400 to-purple-500 text-black text-xs px-3 py-1 rounded-full font-semibold">
                  Rs {service.price.toLocaleString("en-PK")}
                </span>
              )}
            </div>

            <Button
              onClick={() => setBookingOpen(true)}
              variant="gradient"
              className="mt-6 px-8 py-4 text-lg font-semibold shadow-neon hover:shadow-[0_0_40px_cyan] transition-all duration-500"
            >
              Book This Service
            </Button>
          </div>

          {/* Right Panel: Image */}
          <motion.div
            whileHover={{ scale: 1.05, rotateY: 4, rotateX: -3 }}
            className="flex-1 h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(0,255,255,0.15)]"
          >
            <img
              src={imageUrl || "/placeholder.png"}
              alt={service.name}
              className="w-full h-full object-cover object-center rounded-3xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/50 rounded-3xl pointer-events-none" />
          </motion.div>
        </motion.div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      {service.testimonials?.length > 0 && (
        <section className="py-24 px-6 max-w-6xl mx-auto">
          <h3 className="text-4xl font-display font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 drop-shadow-neon">
            What Customers Say
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {service.testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative p-8 rounded-3xl bg-black/40 backdrop-blur-2xl shadow-[0_0_40px_rgba(255,255,255,0.08)] hover:shadow-[0_0_60px_rgba(255,255,255,0.15)] transition-all duration-500"
              >
                <p className="text-white/80 italic mb-4 text-lg">“{t.text}”</p>
                <div className="font-bold text-accent-400 text-lg">{t.name}</div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ---------------- BOOKING MODAL ---------------- */}
      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        prefillService={service}
      />
    </main>
  );
}
