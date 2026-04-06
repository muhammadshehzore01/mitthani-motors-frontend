"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/src/components/ui/Button";
import {
  getProfile,
  getCart,
  getWishlist,
  getOrders,
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  logoutUser,
  getMediaUrl,
} from "@/src/lib/api";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingAddress, setEditingAddress] = useState(null);
  const [newAddress, setNewAddress] = useState({
    full_name: "",
    street_address: "",
    city: "",
    state: "",
    postal_code: "",
    country: "",
    is_default: false,
  });

  useEffect(() => {
  const fetchData = async () => {
    try {
      const [userData, cartData, wishData, orderData, addrData] =
        await Promise.all([
          getProfile(),
          getCart(),
          getWishlist(),
          getOrders(),
          getAddresses(),
        ]);

      setUser(userData);
      setCart(cartData.items || []);
      setWishlist(wishData || []);
      setOrders(orderData || []);
      setAddresses(addrData || []);
    } catch (err) {
      console.error(err);

      // Check if unauthorized
      if (err.message.includes("401") || err.message.includes("Unauthorized")) {
        toast.error("You must be logged in to access your profile");
        setTimeout(() => window.location.href = "/login", 1000);
        return;
      }

      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAddress) {
        await updateAddress(editingAddress.id, newAddress);
        toast.success("Address updated");
      } else {
        await addAddress(newAddress);
        toast.success("Address added");
      }
      const updated = await getAddresses();
      setAddresses(updated);
      setNewAddress({
        full_name: "",
        street_address: "",
        city: "",
        state: "",
        postal_code: "",
        country: "",
        is_default: false,
      });
      setEditingAddress(null);
    } catch (err) {
      toast.error("Failed to save address");
    }
  };

  const handleEditAddress = (addr) => {
    setEditingAddress(addr);
    setNewAddress(addr);
  };

  const handleDeleteAddress = async (id) => {
    if (!confirm("Are you sure you want to delete this address?")) return;
    try {
      await deleteAddress(id);
      setAddresses(addresses.filter((a) => a.id !== id));
      toast.success("Address deleted");
    } catch {
      toast.error("Failed to delete address");
    }
  };

  if (loading)
    return <p className="text-center py-20 text-white">Loading...</p>;
  if (!user)
    return <p className="text-center py-20 text-white">You are not logged in</p>;

  return (
    <section className="max-w-7xl mx-auto py-20 space-y-12 px-4 md:px-0 text-white">
      {/* ---------------- User Info ---------------- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6"
      >
        {user.avatar && (
          <Image
            src={getMediaUrl(user.avatar)}
            width={100}
            height={100}
            className="rounded-full border-4 border-white"
            alt="avatar"
          />
        )}
        <div className="flex-1">
          <h2 className="text-3xl font-bold">{user.user.username}</h2>
          <p className="text-sm opacity-80">{user.user.email}</p>
          <p className="text-sm opacity-80">{user.phone || "No phone added"}</p>
        </div>
        <Button
          onClick={() => {
            logoutUser();          // Clear token
            window.location.href = "/"; // Redirect to home page
          }}
          className="bg-red-500 hover:bg-red-600"
        >
          Logout
        </Button>

      </motion.div>

      {/* ---------------- Sections: Cart / Wishlist / Orders ---------------- */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Cart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl shadow-xl"
        >
          <h3 className="text-xl font-bold mb-4">My Cart</h3>
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <ul className="space-y-3">
              {cart.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between items-center p-3 border border-gray-700 rounded-lg hover:shadow-lg transition"
                >
                  <span>
                    {item.product.name} x {item.quantity}
                  </span>
                  <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>

        {/* Wishlist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl shadow-xl"
        >
          <h3 className="text-xl font-bold mb-4">My Wishlist</h3>
          {wishlist.length === 0 ? (
            <p>No items in wishlist</p>
          ) : (
            <ul className="space-y-3">
              {wishlist.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between items-center p-3 border border-gray-700 rounded-lg hover:shadow-lg transition"
                >
                  <span>{item.product.name}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>

        {/* Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl shadow-xl"
        >
          <h3 className="text-xl font-bold mb-4">My Orders</h3>
          {orders.length === 0 ? (
            <p>No orders placed yet</p>
          ) : (
            <ul className="space-y-3">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="flex justify-between items-center p-3 border border-gray-700 rounded-lg hover:shadow-lg transition"
                >
                  <span>Order #{order.id}</span>
                  <span>{order.status}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>

        {/* Addresses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl shadow-xl"
        >
          <h3 className="text-xl font-bold mb-4">My Addresses</h3>

          <ul className="space-y-3 mb-4">
            {addresses.map((addr) => (
              <li
                key={addr.id}
                className="p-3 border border-gray-700 rounded-lg hover:shadow-lg transition flex justify-between items-start flex-col md:flex-row"
              >
                <div>
                  <p className="font-semibold">{addr.full_name}</p>
                  <p className="text-sm opacity-80">
                    {addr.street_address}, {addr.city}, {addr.state},{" "}
                    {addr.postal_code}, {addr.country}
                  </p>
                  {addr.is_default && (
                    <span className="text-xs bg-indigo-600 px-2 py-0.5 rounded-full mt-1 inline-block">
                      Default
                    </span>
                  )}
                </div>
                <div className="flex space-x-2 mt-2 md:mt-0">
                  <Button
                    size="sm"
                    className="bg-yellow-600 hover:bg-yellow-700"
                    onClick={() => handleEditAddress(addr)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    className="bg-red-500 hover:bg-red-600"
                    onClick={() => handleDeleteAddress(addr.id)}
                  >
                    Delete
                  </Button>
                </div>
              </li>
            ))}
          </ul>

          {/* Add / Edit Address Form */}
          <form
            onSubmit={handleAddressSubmit}
            className="space-y-2 bg-gray-800 p-4 rounded-lg"
          >
            <h4 className="font-semibold text-lg mb-2">
              {editingAddress ? "Edit Address" : "Add New Address"}
            </h4>
            <div className="grid md:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Full Name"
                value={newAddress.full_name}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, full_name: e.target.value })
                }
                className="p-2 rounded bg-gray-700 text-white"
                required
              />
              <input
                type="text"
                placeholder="Street Address"
                value={newAddress.street_address}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, street_address: e.target.value })
                }
                className="p-2 rounded bg-gray-700 text-white"
                required
              />
              <input
                type="text"
                placeholder="City"
                value={newAddress.city}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, city: e.target.value })
                }
                className="p-2 rounded bg-gray-700 text-white"
                required
              />
              <input
                type="text"
                placeholder="State"
                value={newAddress.state}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, state: e.target.value })
                }
                className="p-2 rounded bg-gray-700 text-white"
                required
              />
              <input
                type="text"
                placeholder="Postal Code"
                value={newAddress.postal_code}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, postal_code: e.target.value })
                }
                className="p-2 rounded bg-gray-700 text-white"
                required
              />
              <input
                type="text"
                placeholder="Country"
                value={newAddress.country}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, country: e.target.value })
                }
                className="p-2 rounded bg-gray-700 text-white"
                required
              />
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <input
                type="checkbox"
                checked={newAddress.is_default}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, is_default: e.target.checked })
                }
              />
              <span className="text-sm">Set as default address</span>
            </div>
            <Button type="submit" className="mt-2 bg-indigo-600 hover:bg-indigo-700">
              {editingAddress ? "Update Address" : "Add Address"}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
