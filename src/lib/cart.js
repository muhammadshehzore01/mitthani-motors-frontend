// frontend/src/lib/cart.js
"use client";

import { fetchWithAuth } from "@/src/lib/api";

// Get guest cart from localStorage
export function getGuestCart() {
  try {
    return JSON.parse(localStorage.getItem("guest_cart") || "[]");
  } catch {
    return [];
  }
}

// Save guest cart to localStorage
export function setGuestCart(cart) {
  localStorage.setItem("guest_cart", JSON.stringify(cart));
}

// Merge guest cart into user cart
export async function mergeGuestCart(token) {
  const guestCart = getGuestCart();
  if (!guestCart.length) return;

  for (const item of guestCart) {
    await fetchWithAuth("/orders/cart/add/", {
      method: "POST",
      body: JSON.stringify({
        product_id: item.product_id,
        quantity: item.quantity,
        session_key: localStorage.getItem("session_key"),
      }),
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // Clear guest cart after merging
  localStorage.removeItem("guest_cart");
}
