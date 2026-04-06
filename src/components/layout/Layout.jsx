// frontend\src\components\layout\Layout.jsx
"use client";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { motion } from "framer-motion";
import { Toaster } from "react-hot-toast";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <Toaster position="top-right" />
      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="min-h-screen"
      >
        {children}
      </motion.main>
      <Footer />
    </>
  );
}
