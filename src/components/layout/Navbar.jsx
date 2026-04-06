"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogOut } from "lucide-react";
import { ShoppingCartIcon, UserIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const router = useRouter();

  // Detect login from token
  useEffect(() => {
    const token = localStorage.getItem("token");
    setLoggedIn(!!token);
  }, []);

  // Scroll blur effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP neon line animation
  useEffect(() => {
    gsap.fromTo(
      ".nav-glow",
      { width: 0 },
      { width: "100%", duration: 1.2, ease: "power3.out", delay: 0.3 }
    );
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    setLoggedIn(false);
    setMenuOpen(false);
    router.push("/");
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-lg bg-black/70 border-b border-white/10 shadow-neon"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="rounded-full w-12 h-12 bg-gradient-to-tr from-cyan-400 via-purple-500 to-magenta-400 flex items-center justify-center text-white font-bold shadow-glow">
            MM
          </div>
          <div>
            <motion.div
              className="text-lg font-extrabold leading-none text-white"
              whileHover={{ scale: 1.05 }}
            >
              Mitthani <span className="text-cyan-400">Motors</span>
            </motion.div>
            <div className="text-xs text-neutral-400 -mt-0.5">
              Premium Auto Accessories
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <motion.div key={link.name} whileHover={{ scale: 1.05 }}>
              <Link
                href={link.href}
                className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
              >
                {link.name}
              </Link>
            </motion.div>
          ))}

          <Link
            href="/cart"
            className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition"
          >
            <ShoppingCartIcon className="w-5 h-5" /> Cart
          </Link>

          {loggedIn ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-400 hover:text-red-500 transition font-semibold"
            >
              <LogOut className="w-5 h-5" /> Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 font-semibold transition"
            >
              <UserIcon className="w-5 h-5" /> Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden text-gray-200 hover:text-cyan-400 transition"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Neon underline */}
      <div className="nav-glow h-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400" />

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-black/90 backdrop-blur-lg border-t border-white/10 shadow-lg"
          >
            <div className="flex flex-col items-center py-6 space-y-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 hover:text-cyan-400 text-lg font-medium transition"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 text-lg transition"
              >
                <ShoppingCartIcon className="w-5 h-5" /> Cart
              </Link>

              {loggedIn ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-400 hover:text-red-500 text-lg font-semibold transition"
                >
                  <LogOut className="w-5 h-5" /> Logout
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 text-lg font-semibold transition"
                >
                  <UserIcon className="w-5 h-5" /> Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
