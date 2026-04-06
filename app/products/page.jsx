"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Fade } from "react-awesome-reveal";

import { getProducts, getCategories, getBrands } from "@/src/lib/api";
import ProductCard from "./ProductCard";
import Button from "@/src/components/ui/Button";

export default function ProductsPage() {
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [brands, setBrands] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(12);
  const [particlePositions, setParticlePositions] = useState([]);

  // ---------------- FETCH PRODUCTS, CATEGORIES & BRANDS ----------------
  useEffect(() => {
    async function fetchData() {
      try {
        const productsData = await getProducts();
        const productsList = Array.isArray(productsData)
          ? productsData
          : productsData.results || [];
        setProducts(productsList);

        const cats = Array.from(
          new Set(productsList.map((p) => p.category?.name || "Other"))
        );
        setCategories(["All", ...cats]);

        const brandsData = await getBrands();
        setBrands(brandsData);
      } catch (err) {
        console.error("Failed to fetch products/categories/brands:", err);
      }
    }
    fetchData();
  }, []);

  // ---------------- PARTICLE BACKGROUND ----------------
  useEffect(() => {
    const particles = Array.from({ length: 25 }).map(() => ({
      x: Math.random() * 2000 - 1000,
      y: 600 + Math.random() * 200,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 5,
      size: 1 + Math.random() * 3,
      color: ["cyan", "purple", "magenta"][
        Math.floor(Math.random() * 3)
      ],
    }));
    setParticlePositions(particles);
  }, []);

  // ---------------- FILTERED PRODUCTS ----------------
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (p) => p.category?.name === selectedCategory
        );

  const handleLoadMore = () => setVisibleCount((s) => s + 12);

  return (
    <main className="min-h-screen bg-gradient-hero text-gray-100 relative overflow-hidden">
      {/* ---------------- HERO SECTION ---------------- */}
      <section className="relative min-h-[50vh] flex flex-col items-center justify-center text-center px-6 mb-16">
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

        <Fade direction="up" triggerOnce>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 drop-shadow-neon">
            🚗 Premium Car Showroom
          </h1>
          <p className="text-white/70 max-w-3xl mx-auto text-lg sm:text-xl mb-6">
            Explore the latest upgrades, exclusive modifications, and
            high-performance car accessories.
          </p>
        </Fade>

        <div className="flex justify-center flex-wrap gap-4">
          <Button
            as="a"
            href="#products"
            variant="gradient"
            className="px-8 py-3 text-lg font-semibold shadow-neon hover:scale-105 transition-transform duration-300"
          >
            Browse Products
          </Button>
        </div>
      </section>

      {/* ---------------- SIDEBAR FILTERS & PRODUCTS ---------------- */}
      <section className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col gap-3 sticky top-24 w-60 flex-shrink-0">
          <h3 className="text-white/70 uppercase text-sm font-bold">Categories</h3>
          {categories.map((cat) => (
            <motion.div
              key={cat}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                onClick={() => setSelectedCategory(cat)}
                variant={selectedCategory === cat ? "gradient" : "outline"}
                className="px-6 py-2 text-sm sm:text-base w-full"
              >
                {cat}
              </Button>
            </motion.div>
          ))}

          <h3 className="text-white/70 uppercase text-sm font-bold mt-6">Brands</h3>
          {brands.map((brand) => (
            <motion.div
              key={brand.id}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                onClick={() => router.push(`/products/brand/${brand.slug}`)}
                variant="outline"
                className="px-6 py-2 text-sm sm:text-base w-full"
              >
                {brand.name}
              </Button>
            </motion.div>
          ))}
        </aside>

        {/* Mobile Horizontal Filters */}
        <div className="flex-1 flex flex-col">
          <div className="flex overflow-x-auto md:hidden gap-3 mb-6">
            {categories.map((cat) => (
              <motion.div
                key={cat}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  onClick={() => setSelectedCategory(cat)}
                  variant={selectedCategory === cat ? "gradient" : "outline"}
                  className="px-6 py-2 text-sm sm:text-base flex-shrink-0"
                >
                  {cat}
                </Button>
              </motion.div>
            ))}

            {brands.map((brand) => (
              <motion.div
                key={brand.id}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  onClick={() => router.push(`/products/brand/${brand.slug}`)}
                  variant="outline"
                  className="px-6 py-2 text-sm sm:text-base flex-shrink-0"
                >
                  {brand.name}
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Products Grid */}
          <motion.div
            id="products"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {filteredProducts.slice(0, visibleCount).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.6, ease: "easeOut" }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}

            {visibleCount < filteredProducts.length && (
              <div className="col-span-full flex justify-center mt-6">
                <Button
                  onClick={handleLoadMore}
                  variant="gradient"
                  className="px-10 py-4 text-lg font-semibold shadow-neon hover:scale-105 transition-transform duration-300"
                >
                  Load More
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
