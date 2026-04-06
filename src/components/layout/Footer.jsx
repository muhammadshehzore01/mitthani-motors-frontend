"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
  ];

  const socials = [
    { icon: <Facebook className="w-5 h-5" />, href: "https://facebook.com" },
    { icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com" },
    { icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-black via-neutral-900 to-neutral-950 border-t border-white/10 text-gray-300 py-12 overflow-hidden">
      {/* Animated gradient glow background */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 via-accent-500/10 to-brand-700/10 blur-3xl opacity-40 animate-pulse" />

      <div className="container mx-auto relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <div className="rounded-full w-12 h-12 bg-gradient-to-tr from-brand-500 to-accent-600 flex items-center justify-center text-white font-extrabold shadow-[0_0_20px_var(--tw-shadow-color)] shadow-accent-500/40">
              MM
            </div>
            <div>
              <h2 className="text-xl font-orbitron font-extrabold text-white tracking-wide">
                Mitthani <span className="text-accent-500">Motors</span>
              </h2>
              <p className="text-xs text-neutral-400 uppercase tracking-widest">
                Premium Car Accessories
              </p>
            </div>
          </motion.div>

          <p className="mt-2 text-sm text-neutral-500">
            © {new Date().getFullYear()} Your Brand — All Rights Reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
          {links.map((link) => (
            <motion.div key={link.name} whileHover={{ scale: 1.08 }}>
              <Link
                href={link.href}
                className="text-gray-300 hover:text-accent-400 transition-all duration-300 hover:drop-shadow-[0_0_6px_var(--tw-shadow-color)] hover:shadow-accent-400/70"
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex gap-5 mt-2 md:mt-0">
          {socials.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.25, rotate: 5 }}
              className="text-gray-400 hover:text-accent-400 transition-all duration-300 hover:drop-shadow-[0_0_8px_var(--tw-shadow-color)] hover:shadow-accent-400/70"
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </div>

      {/* Subtle bottom glow line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-500/40 to-transparent" />
    </footer>
  );
}
