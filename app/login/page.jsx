// frontend\app\login\page.jsx
"use client";

import { useState } from "react";
import { loginUser, registerUser } from "@/src/lib/api";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/src/components/ui/Button";

export default function AuthPage() {
  const router = useRouter();

  const [tab, setTab] = useState("login"); // "login" or "signup"

  // Separate states for login and signup
  const [loginForm, setLoginForm] = useState({ usernameOrEmail: "", password: "" });
  const [signupForm, setSignupForm] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    password: "",
  });

  const handleLoginChange = (e) => setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  const handleSignupChange = (e) => setSignupForm({ ...signupForm, [e.target.name]: e.target.value });

  // ---------------- Login ----------------
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginUser({ username: loginForm.usernameOrEmail, password: loginForm.password });
      toast.success("Logged in successfully!");
      router.push("/profile/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  // ---------------- Signup ----------------
  // ---------------- Signup ----------------
  const handleSignup = async (e) => {
    e.preventDefault();

    const payload = Object.fromEntries(
      Object.entries(signupForm).filter(([_, v]) => v.trim() !== "")
    );

    try {
      const res = await registerUser(payload); // register API
      toast.success("Registered successfully! Logging you in...");

      // Automatically login after signup
      await loginUser({ username: payload.username, password: payload.password });

      router.push("/profile"); // redirect to profile page
    } catch (err) {
      toast.error(err.message);
    }
  };

  // ---------------- Animations ----------------
  const formVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -30, transition: { duration: 0.3 } },
  };

  return (
    <section className="pt-[120px] max-w-2xl mx-auto px-4">
      {/* pt-[120px] ensures content starts below fixed navbar */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="premium-card p-8 shadow-xl rounded-2xl bg-black/80 backdrop-blur-md"
      >
        {/* Tab buttons */}
        <div className="flex justify-center mb-6">
          <button
            className={`px-6 py-2 font-semibold rounded-lg transition ${
              tab === "login"
                ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
            onClick={() => setTab("login")}
          >
            Login
          </button>
          <button
            className={`px-6 py-2 font-semibold rounded-lg transition ml-4 ${
              tab === "signup"
                ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
            onClick={() => setTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {/* Animated forms */}
        <AnimatePresence mode="wait">
          {tab === "login" ? (
            <motion.form
              key="login"
              variants={formVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onSubmit={handleLogin}
              className="space-y-4"
            >
              <input
                type="text"
                name="usernameOrEmail"
                placeholder="Email or Username"
                value={loginForm.usernameOrEmail}
                onChange={handleLoginChange}
                className="w-full p-3 rounded-lg border focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
                autoFocus
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={loginForm.password}
                onChange={handleLoginChange}
                className="w-full p-3 rounded-lg border focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
              <Button type="submit" className="w-full">
                Login
              </Button>
            </motion.form>
          ) : (
            <motion.form
              key="signup"
              variants={formVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onSubmit={handleSignup}
              className="space-y-4"
            >
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={signupForm.username}
                onChange={handleSignupChange}
                className="w-full p-3 rounded-lg border focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
                autoFocus
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={signupForm.email}
                onChange={handleSignupChange}
                className="w-full p-3 rounded-lg border focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
              <input
                type="text"
                name="first_name"
                placeholder="First Name"
                value={signupForm.first_name}
                onChange={handleSignupChange}
                className="w-full p-3 rounded-lg border focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
              <input
                type="text"
                name="last_name"
                placeholder="Last Name"
                value={signupForm.last_name}
                onChange={handleSignupChange}
                className="w-full p-3 rounded-lg border focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={signupForm.password}
                onChange={handleSignupChange}
                className="w-full p-3 rounded-lg border focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
              <Button type="submit" className="w-full">
                Sign Up
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
