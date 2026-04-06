// frontend\src\components\ui\Buttion.jsx
"use client";
import clsx from "clsx";

export default function Button({ children, className = "", variant = "primary", ...props }) {
  const base = "inline-flex items-center justify-center rounded-xl px-5 py-2.5 font-medium shadow-md transition transform hover:-translate-y-0.5";
  const styles = {
    primary: "bg-gradient-to-tr from-brand-600 to-brand-800 text-white shadow-glow",
    ghost: "bg-white border border-gray-200 text-gray-700",
    accent: "bg-accent-500 text-white",
  };
  return (
    <button className={clsx(base, styles[variant], className)} {...props}>
      {children}
    </button>
  );
}
