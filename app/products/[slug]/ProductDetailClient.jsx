"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Fade } from "react-awesome-reveal";
import Button from "@/src/components/ui/Button";
import { getProduct, getProducts, addToCart } from "@/src/lib/api";
import { getMediaUrl } from "@/src/lib/media";
import ProductCard from "../ProductCard";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [particlePositions, setParticlePositions] = useState([]);
  const [loadingCart, setLoadingCart] = useState(false);

  // Fetch Product
  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProduct(slug);
        setProduct(data);

        // Fetch related products (same category)
        if (data.category?.id) {
          const allProducts = await getProducts(`?category=${data.category.id}`);
          const filtered = allProducts.filter((p) => p.slug !== data.slug);
          setRelatedProducts(filtered);
        }
      } catch (err) {
        console.error("Failed to fetch product:", err);
      }
    }
    fetchProduct();
  }, [slug]);

  // Particle animation
  useEffect(() => {
    const particles = Array.from({ length: 20 }).map(() => ({
      x: Math.random() * 2000 - 1000,
      y: 300 + Math.random() * 200,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 5,
      size: 1 + Math.random() * 3,
      color: ["cyan", "purple", "magenta"][Math.floor(Math.random() * 3)],
    }));
    setParticlePositions(particles);
  }, []);

  if (!product) return null;

  const handleAddToCart = async () => {
    try {
      setLoadingCart(true);
      await addToCart(product.id, 1);
      alert("Added to cart!");
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    } finally {
      setLoadingCart(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-hero text-gray-100 relative overflow-hidden pt-28">

      {/* ---------------- HERO / PRODUCT DETAIL ---------------- */}
      <section className="relative flex flex-col md:flex-row items-center justify-center text-center md:text-left px-6 gap-8">
        {particlePositions.map((p, i) => (
          <motion.div
            key={i}
            initial={{ x: p.x, y: p.y, scale: 0 }}
            animate={{ y: p.y - 400, scale: 1, opacity: [0, 1, 0] }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              repeatDelay: p.delay,
              ease: "easeInOut",
            }}
            className={`absolute w-${p.size} h-${p.size} rounded-full blur-md ${
              p.color === "cyan"
                ? "bg-cyan-400/40"
                : p.color === "purple"
                ? "bg-purple-400/40"
                : "bg-magenta-400/40"
            }`}
          />
        ))}

        {/* Product Image */}
        <Fade direction="up" triggerOnce>
          <div className="flex-1 max-w-md">
            <img
              src={getMediaUrl(product.main_image_url || product.images?.[0]?.image_url)}
              alt={product.name}
              className="w-full h-auto rounded-2xl shadow-neon"
            />
          </div>
        </Fade>

        {/* Product Info */}
        <Fade direction="up" triggerOnce>
          <div className="flex-1 flex flex-col items-center md:items-start gap-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 drop-shadow-neon">
              {product.name}
            </h1>
            <p className="text-white/70 text-lg">
              Category:{" "}
              <span
                className="font-semibold cursor-pointer hover:underline"
                onClick={() => router.push(`/products/category/${product.category?.slug}`)}
              >
                {product.category?.name}
              </span>{" "}
              | Brand:{" "}
              <span
                className="font-semibold cursor-pointer hover:underline"
                onClick={() => router.push(`/products/brand/${product.brand?.slug}`)}
              >
                {product.brand?.name}
              </span>
            </p>

            <p className="text-3xl font-bold mt-4">
              Rs {product.discount_price || product.price}
              {product.discount_price && (
                <span className="line-through text-white/50 ml-2">
                  Rs {product.price}
                </span>
              )}
            </p>

            <p className="text-white/70 mt-2">
              Stock: {product.stock > 0 ? product.stock : "Out of Stock"}
            </p>

            <p className="mt-4 text-white/70 max-w-lg">{product.description}</p>

            <div className="flex gap-4 mt-6 flex-wrap">
              <Button
                onClick={handleAddToCart}
                disabled={loadingCart || product.stock <= 0}
                variant="gradient"
                className="px-8 py-3 text-lg font-semibold shadow-neon hover:scale-105 transition-transform duration-300"
              >
                {loadingCart ? "Adding..." : "Add to Cart"}
              </Button>
              <Button
                onClick={() => alert("Added to wishlist!")}
                variant="outline"
                className="px-8 py-3 text-lg font-semibold hover:scale-105 transition-transform duration-300"
              >
                Wishlist
              </Button>
            </div>
          </div>
        </Fade>
      </section>

      {/* ---------------- PRODUCT IMAGES GALLERY ---------------- */}
      {product.images?.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {product.images.map((img, i) => (
            <motion.img
              key={i}
              src={getMediaUrl(img.image_url)}
              alt={`Image ${i + 1}`}
              className="w-full h-auto rounded-xl shadow-neon cursor-pointer hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
            />
          ))}
        </section>
      )}

      {/* ---------------- RELATED PRODUCTS ---------------- */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 mt-20">
          <Fade direction="up" triggerOnce>
            <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 drop-shadow-neon">
              Related Products
            </h2>
          </Fade>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {relatedProducts.map((prod, i) => (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.6, ease: "easeOut" }}
              >
                <ProductCard product={prod} />
              </motion.div>
            ))}
          </motion.div>
        </section>
      )}
    </main>
  );
}
