"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FiSend } from "react-icons/fi";
import { toast } from "react-hot-toast";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    toast.success("Message sent successfully! 🚀");
    setLoading(false);
  }

  return (
    <section className="relative py-28 bg-gradient-to-b from-black via-neutral-950 to-black overflow-hidden">
      {/* Glowing gradient background */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.25)_0%,transparent_70%)] blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-5xl sm:text-6xl font-display font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 drop-shadow-[0_0_25px_rgba(255,80,0,0.4)]"
        >
          Get In Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-neutral-300 text-lg mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Have questions or need a quote? Our team is always ready to help.  
          Fill out the form below — let’s make your car extraordinary.
        </motion.p>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left bg-gradient-to-b from-neutral-900/70 to-black/80 border border-white/10 p-8 rounded-2xl backdrop-blur-md shadow-[0_0_40px_rgba(255,120,0,0.15)]"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-950/70 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-orange-400 w-full transition-all"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-950/70 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-orange-400 w-full transition-all"
            required
          />
          <input
            type="text"
            placeholder="Subject"
            className="px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-950/70 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-orange-400 w-full sm:col-span-2 transition-all"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-950/70 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-orange-400 w-full sm:col-span-2 transition-all resize-none"
            required
          />

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="sm:col-span-2 relative group px-10 py-4 text-lg font-semibold text-white rounded-xl overflow-hidden bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 shadow-[0_0_25px_rgba(255,120,0,0.4)] hover:shadow-[0_0_35px_rgba(255,120,0,0.6)] transition-all"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {loading ? "Sending..." : "Send Message"}
              <FiSend className="text-xl group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.2 }}
              className="absolute inset-0 bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 blur-xl"
            />
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
