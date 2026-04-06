"use client";

import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/src/components/ui/Button";
import { getCart, updateCartItem, removeCartItem, placeOrder } from "@/src/lib/api";
import { mergeGuestCart } from "@/src/lib/cart"; // merge guest cart
import { getMediaUrl } from "@/src/lib/media";
import { FiCheckCircle } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

// -------------------- Helper --------------------
function getProductImageUrl(product) {
  if (!product) return "/placeholder.png";

  const main = product.main_image;
  if (main && typeof main === "object") {
    if (main.image_url) return getMediaUrl(main.image_url);
    if (main.image) return getMediaUrl(main.image);
  }
  if (main && typeof main === "string") return getMediaUrl(main);
  if (product.images?.length) {
    const first = product.images[0];
    if (first?.image_url) return getMediaUrl(first.image_url);
    if (first?.image) return getMediaUrl(first.image);
  }
  return "/placeholder.png";
}

// -------------------- CartPage --------------------
export default function CartPage() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const router = useRouter();

  // -------------------- Fetch and merge cart --------------------
  useEffect(() => {
    async function fetchAndMerge() {
      const token = localStorage.getItem("token");

      if (token) {
        try {
          await mergeGuestCart(token); // merge guest cart into user cart
        } catch (err) {
          console.error("Failed to merge guest cart:", err);
        }
      }

      try {
        const data = await getCart();
        // Remove duplicates in case merge created them
        const consolidated = {};
        data.items.forEach((item) => {
          const key = item.product.id;
          if (consolidated[key]) {
            consolidated[key].quantity += item.quantity;
          } else {
            consolidated[key] = { ...item };
          }
        });
        setCart({ items: Object.values(consolidated) });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchAndMerge();
  }, []);

  // -------------------- Handlers --------------------
  const handleRemove = async (id) => {
    try {
      await removeCartItem(id);
      setCart((prev) => ({
        ...prev,
        items: prev.items.filter((it) => it.id !== id),
      }));
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove item");
    }
  };

  const handleQuantityChange = async (id, qty) => {
    if (qty <= 0) return;
    try {
      await updateCartItem(id, qty);
      setCart((prev) => ({
        ...prev,
        items: prev.items.map((it) => (it.id === id ? { ...it, quantity: qty } : it)),
      }));
    } catch (err) {
      console.error(err);
      toast.error("Failed to update quantity");
    }
  };

  const cartTotal = useMemo(() => {
    return cart?.items?.reduce(
      (sum, it) => sum + it.quantity * (it.product.discount_price || it.product.price),
      0
    ) || 0;
  }, [cart]);

  const handlePlaceOrder = async () => {
    setPlacingOrder(true);
    try {
      const token = localStorage.getItem("token");

      // Merge guest cart again before placing order
      if (token) {
        try {
          await mergeGuestCart(token);
        } catch (err) {
          console.error("Failed to merge guest cart:", err);
        }
      }

      // Check login
      const res = await fetch("/api/users/me/", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        toast.error("You must be logged in to place an order!");
        setTimeout(() => router.push("/login"), 1200);
        return;
      }

      // Place order
      await placeOrder({});
      setCart({ items: [] });
      localStorage.removeItem("session_key");
      setSuccessMessage("🎉 Order placed successfully!");
      setTimeout(() => setSuccessMessage(""), 4000);
    } catch (err) {
      console.error(err);
      toast.error("Failed to place order");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) return <div className="py-20 text-center text-white">Loading cart…</div>;

  // -------------------- Render --------------------
  return (
    <section className="pt-[120px] pb-12 max-w-7xl mx-auto px-6 relative">
      {/* Success message */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 text-black px-6 py-3 rounded-xl shadow-neon z-50 font-semibold flex items-center gap-2"
          >
            <FiCheckCircle className="text-xl" />
            {successMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 drop-shadow-neon">
        Your Cart
      </h2>

      <AnimatePresence>
        {cart.items?.length ? (
          <motion.div layout className="flex flex-col gap-6">
            {cart.items.map((it) => (
              <motion.div
                key={it.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 shadow-neon rounded-xl bg-gray-900/50 hover:scale-[1.01] transition-transform duration-300"
              >
                <div className="flex items-center gap-4 flex-1">
                  <img
                    src={getProductImageUrl(it.product)}
                    alt={it.product.name}
                    className="w-28 h-28 object-cover rounded-xl shadow-md"
                    onError={(e) => (e.currentTarget.src = "/placeholder.png")}
                  />
                  <div className="flex flex-col gap-1">
                    <div className="font-semibold text-lg text-white">{it.product.name}</div>
                    <div className="text-gray-400 text-sm">
                      Price: ₹{it.product.discount_price || it.product.price}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      Qty:
                      <input
                        type="number"
                        min={1}
                        value={it.quantity}
                        onChange={(e) =>
                          handleQuantityChange(it.id, parseInt(e.target.value))
                        }
                        className="w-16 text-center border rounded bg-gray-800 text-white"
                      />
                    </div>
                    <div className="text-gray-200 text-sm font-medium mt-1">
                      Line Total: ₹
                      {(it.quantity * (it.product.discount_price || it.product.price)).toFixed(2)}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 mt-4 md:mt-0">
                  <Button
                    variant="ghost"
                    className="text-red-500 hover:text-red-400"
                    onClick={() => handleRemove(it.id)}
                  >
                    Remove
                  </Button>
                </div>
              </motion.div>
            ))}

            <div className="mt-6 flex flex-col md:flex-row justify-between items-center border-t border-gray-700 pt-6">
              <div className="text-xl font-bold text-white">Total: ₹{cartTotal.toFixed(2)}</div>
              <Button
                className="mt-4 md:mt-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 text-black px-6 py-3 rounded-xl shadow-neon hover:scale-[1.02] transition-transform duration-300"
                onClick={handlePlaceOrder}
                disabled={placingOrder}
              >
                {placingOrder ? "Placing..." : "Place Order"}
              </Button>
            </div>
          </motion.div>
        ) : (
          <div className="text-gray-500 text-center py-20 text-lg">Your cart is empty</div>
        )}
      </AnimatePresence>
    </section>
  );
}
