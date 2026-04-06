"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/src/components/ui/Button";
import { toast } from "react-hot-toast";

export default function BookingModal({ open, onClose, prefillService }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      setDate("");
      setTime("");
      setContact("");
      setNotes("");
    }
  }, [open]);

  async function submitBooking(e) {
    e.preventDefault();

    if (!date || !time || !contact) {
      toast.error("Please fill all required fields.");
      return;
    }

    const payload = {
      service: prefillService?.id || null,
      name: prefillService?.name || "General Booking",
      contact,
      date,
      time,
      notes,
    };

    try {
      setLoading(true);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE}/services/book/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      // Safely parse JSON
      let data;
      try {
        data = await res.json();
      } catch {
        data = { error: "Server returned invalid response." };
      }

      if (!res.ok) {
        toast.error(data.error || "Failed to book service.");
        return;
      }

      toast.success(data.message || "Booking confirmed!");
      onClose();
    } catch (err) {
      console.error("Booking error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 20, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-lg rounded-2xl bg-gradient-to-b from-neutral-900/90 to-black/80 border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-display font-bold text-white">
                {prefillService ? `Book: ${prefillService.name}` : "Book a Service"}
              </h3>
              <button onClick={onClose} className="text-neutral-400 hover:text-white">
                ✕
              </button>
            </div>

            <form onSubmit={submitBooking} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm text-neutral-300 mb-1">Service</label>
                <input
                  readOnly
                  value={prefillService ? prefillService.name : "General Booking"}
                  className="w-full rounded-lg p-3 bg-neutral-800 border border-neutral-700 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-neutral-300 mb-1">Date</label>
                  <input
                    required
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg p-3 bg-neutral-800 border border-neutral-700 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-300 mb-1">Time</label>
                  <input
                    required
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-lg p-3 bg-neutral-800 border border-neutral-700 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-neutral-300 mb-1">Contact (phone / email)</label>
                <input
                  required
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="03xx-xxxxxxx or you@domain.com"
                  className="w-full rounded-lg p-3 bg-neutral-800 border border-neutral-700 text-white"
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-300 mb-1">Notes (optional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any additional information..."
                  className="w-full rounded-lg p-3 bg-neutral-800 border border-neutral-700 text-white resize-none h-24"
                />
              </div>

              <div className="flex gap-3 mt-2">
                <Button
                  type="submit"
                  variant="gradient"
                  className="flex-1 py-3"
                  disabled={loading}
                >
                  {loading ? "Booking..." : "Confirm Booking"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 py-3"
                  onClick={onClose}
                  disabled={loading}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
