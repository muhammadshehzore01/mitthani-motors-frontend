// frontend/src/lib/api.js

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000/api";
import { getGuestCart, setGuestCart, mergeGuestCart } from "./cart"; 

// ------------------------- FETCH HELPER -------------------------
const PUBLIC_ENDPOINTS = ["/core/home-hero/", "/products/", "/services/", "/orders/cart/",];

async function fetchWithAuth(url, options = {}) {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Skip auth for public endpoints or if explicitly passed
  const skipAuth =
    options.skipAuth || PUBLIC_ENDPOINTS.some((pub) => url.startsWith(pub)) || !token;

  const headers = {
    "Content-Type": "application/json",
    ...(token && !skipAuth ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${url}`, { ...options, headers });

  let data;
  try {
    data = await res.json();
  } catch {
    data = {};
  }

  if (!res.ok) {
    console.error("API Error:", url, res.status, res.statusText, data);
    throw new Error(data.detail || `API Error (${res.status})`);
  }

  return data;
}

// ------------------------- accounts -------------------------
export async function loginUser(credentials) {
  const res = await fetch(`${API_BASE}/accounts/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await res.json().catch(() => ({}));

  if (res.ok && data.tokens?.access) {
    localStorage.setItem("token", data.tokens.access);

    // Merge guest cart into user cart
    try {
      await mergeGuestCart(data.tokens.access);
    } catch (err) {
      console.error("Failed to merge guest cart:", err);
    }

    return data;
  } else {
    let msg = data.detail || "Login failed";
    if (!data.detail && typeof data === "object") {
      msg = Object.entries(data)
        .map(([key, val]) => `${key}: ${Array.isArray(val) ? val.join(", ") : val}`)
        .join(" | ");
    }
    throw new Error(msg);
  }
}

export async function registerUser(payload) {
  const res = await fetch(`${API_BASE}/accounts/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));

  if (res.ok) {
    return data;
  } else {
    let msg = data.detail || "Registration failed";
    if (!data.detail && typeof data === "object") {
      msg = Object.entries(data)
        .map(([key, val]) => `${key}: ${Array.isArray(val) ? val.join(", ") : val}`)
        .join(" | ");
    }
    throw new Error(msg);
  }
}

export async function getProfile() {
  return fetchWithAuth("/accounts/profile/");
}

export function logoutUser() {
  localStorage.removeItem("token");
}

// ----------------------- HOME HERO -----------------------

export async function getHomeHero() {
  return fetchWithAuth("/core/home-hero/");
}

// ----------------------- PRODUCTS -----------------------
export async function getProducts(params = "") {
  return fetchWithAuth(`/products/${params}`);
}

export async function getProduct(slug) {
  return fetchWithAuth(`/products/${slug}/`);
}
export async function getCategories() {
  return fetchWithAuth("/products/categories/");
}

export async function getBrands() {
  return fetchWithAuth("/products/brands/");
}

export async function searchProducts(query) {
  return fetchWithAuth(`/products/?search=${encodeURIComponent(query)}`);
}

// ------------------------- SERVICES -------------------------
export async function getServices(params = "") {
  const path = params ? `/services/${params}/` : `/services/`;
  return fetchWithAuth(path);
}

export async function getService(slugOrId) {
  if (!slugOrId) throw new Error("Service ID or slug is required");
  return fetchWithAuth(`/services/${slugOrId}/`);
}

export async function getFeaturedServices() {
  return fetchWithAuth(`/services/?featured=true`);
}

// ------------------------- CART -------------------------
// ------------------------- CART -------------------------
export async function getCart() {
  let session_key = localStorage.getItem("session_key");
  const url = session_key ? `/orders/cart/?session_key=${session_key}` : "/orders/cart/";
  return fetchWithAuth(url);
}

export async function addToCart(productId, quantity = 1) {
  let session_key = localStorage.getItem("session_key");
  if (!session_key) {
    session_key = crypto.randomUUID();
    localStorage.setItem("session_key", session_key);
  }

  // Store guest cart locally
  const guestCart = getGuestCart();
  const exists = guestCart.find((i) => i.product_id === productId);
  if (exists) {
    exists.quantity += quantity;
  } else {
    guestCart.push({ product_id: productId, quantity });
  }
  setGuestCart(guestCart);

  return fetchWithAuth("/orders/cart/add/", {
    method: "POST",
    body: JSON.stringify({ product_id: productId, quantity, session_key }),
  });
}



// Corrected endpoints for update and delete
export async function updateCartItem(itemId, quantity) {
  return fetchWithAuth(`/orders/cart/item/${itemId}/`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });
}

export async function removeCartItem(itemId) {
  return fetchWithAuth(`/orders/cart/item/${itemId}/`, {
    method: "DELETE",
  });
}




// ------------------------- ORDERS -------------------------
export async function placeOrder(orderData = {}) {
  // If no user is logged in, attach session_key from localStorage (or generate one)
  if (typeof window !== "undefined" && !localStorage.getItem("token")) {
    if (!orderData.session_key) {
      let sessionKey = localStorage.getItem("session_key");
      if (!sessionKey) {
        // generate a simple random session key
        sessionKey = Math.random().toString(36).substring(2, 15);
        localStorage.setItem("session_key", sessionKey);
      }
      orderData.session_key = sessionKey;
    }
  }

  return fetchWithAuth("/orders/create/", {
    method: "POST",
    body: JSON.stringify(orderData),
  });
}

export async function getOrders() {
  return fetchWithAuth("/orders/");
}

export async function getOrderDetail(orderId) {
  return fetchWithAuth(`/orders/${orderId}/`);
}

// ------------------------- WISHLIST -------------------------
export async function getWishlist() {
  return fetchWithAuth("/accounts/wishlist/");
}

export async function addToWishlist(productId) {
  return fetchWithAuth("/accounts/wishlist/", {
    method: "POST",
    body: JSON.stringify({ product_id: productId }),
  });
}

export async function removeWishlistItem(id) {
  return fetchWithAuth(`/accounts/wishlist/${id}/`, {
    method: "DELETE",
  });
}

// ------------------------- Address -------------------------
export async function getAddresses() {
  return fetchWithAuth("/accounts/addresses/");
}

export async function addAddress(data) {
  return fetchWithAuth("/accounts/addresses/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateAddress(id, data) {
  return fetchWithAuth(`/accounts/addresses/${id}/`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteAddress(id) {
  return fetchWithAuth(`/accounts/addresses/${id}/`, {
    method: "DELETE",
  });
}



// ------------------------- MEDIA URL -------------------------
export function getMediaUrl(path = "") {
  if (!path) return "/placeholder.png"; // fallback

  if (path.startsWith("http")) return path;

  const cleanPath = path.replace(/^\/+/, "");
  const base = process.env.NEXT_PUBLIC_API_BASE?.replace(/\/api\/?$/, "") || "http://localhost:8000";

  const finalPath = cleanPath.startsWith("media/") ? cleanPath : `media/${cleanPath}`;

  return `${base}/${finalPath}`;
}





export async function getCurrentUser() {
  try {
    const res = await fetchWithAuth("/api/users/me/"); // your endpoint to get current user
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Error fetching current user:", err);
    return null;
  }
}



export { fetchWithAuth };
