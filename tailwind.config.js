/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
    "./pages/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#2563eb", // electric blue
          600: "#1d4ed8",
          700: "#1e40af",
          800: "#1e3a8a",
          900: "#172554",
        },
        accent: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316", // vivid orange (car mod accent)
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
        },
        neutral: {
          50: "#fafafa",
          100: "#f4f4f5",
          200: "#e4e4e7",
          300: "#d4d4d8",
          400: "#a1a1aa",
          500: "#71717a",
          600: "#52525b",
          700: "#3f3f46",
          800: "#27272a",
          900: "#18181b",
        },
        gradient: {
          start: "#0f172a", // deep navy
          mid: "#1e293b",
          end: "#020617", // near-black
        },
      },

      fontFamily: {
        sans: ["Poppins", "Inter", "system-ui", "sans-serif"],
        display: ["Orbitron", "Poppins", "sans-serif"],
        tech: ["Rajdhani", "Poppins", "sans-serif"],
      },

      boxShadow: {
        glow: "0 0 25px rgba(59,130,246,0.35)",
        neon: "0 0 30px rgba(249,115,22,0.45)",
        card: "0 8px 30px rgba(0,0,0,0.2)",
      },

      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-hero": "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #020617 100%)",
      },

      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "2rem",
          lg: "3rem",
          xl: "4rem",
          "2xl": "5rem",
        },
      },

      // ⚡️ Custom components (usable via className)
      components: {
        // Buttons
        ".btn-primary": {
          "@apply px-6 py-3 font-semibold rounded-xl bg-gradient-to-r from-primary-600 to-accent-500 text-white shadow-neon hover:from-primary-500 hover:to-accent-400 transition-all duration-300 ease-in-out transform hover:scale-[1.03]": {},
        },
        ".btn-outline": {
          "@apply px-6 py-3 font-semibold rounded-xl border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white transition-all duration-300 ease-in-out": {},
        },

        // Cards
        ".card-glass": {
          "@apply bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl shadow-card hover:shadow-neon hover:scale-[1.02] transition-transform duration-300 ease-in-out": {},
        },
        ".card-dark": {
          "@apply bg-gradient-to-b from-neutral-800 to-neutral-900 text-white rounded-2xl p-6 shadow-glow hover:shadow-neon transition-all duration-300": {},
        },
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
    // comment out if not installed:
    // require("tailwind-scrollbar-hide"),
    function ({ addComponents, theme }) {
      addComponents(theme("extend.components"));
    },
  ],
};
