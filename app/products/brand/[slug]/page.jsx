// frontend\app\products\brand\[slug]\page.jsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Fade } from "react-awesome-reveal";

import { getProducts, getBrands } from "@/src/lib/api";
import ProductCard from "../../ProductCard";
import Button from "@/src/components/ui/Button";

export default function BrandPage() {
  const params = useParams();
  const { slug } = params;
  const router = useRouter();

  const [brand, setBrand] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(12);
  const [loading, setLoading] = useState(true);

  // ---------------- FETCH BRAND & PRODUCTS ----------------
  useEffect(() => {
    async function fetchBrandAndProducts() {
      try {
        const allBrands = await getBrands();
        const brandData = allBrands.find((b) => b.slug === slug);

        if (!brandData) {
          router.push("/products"); // redirect if brand not found
          return;
        }

        setBrand(brandData);

        const allProducts = await getProducts();
        const brandProducts = allProducts.filter(
          (p) => p.brand?.slug === slug
        );
        setProducts(brandProducts);

        const cats = Array.from(
          new Set(brandProducts.map((p) => p.category?.name || "Other"))
        );
        setCategories(["All", ...cats]);
        setSelectedCategory("All");
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchBrandAndProducts();
  }, [slug, router]);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category?.name === selectedCategory);

  const handleLoadMore = () => setVisibleCount((prev) => prev + 12);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl">
        Loading...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-hero text-gray-100 relative overflow-x-hidden">
      {/* ---------------- HERO ---------------- */}
      <section className="relative min-h-[50vh] flex flex-col items-center justify-center text-center px-6 mb-12">
        <Fade direction="up" triggerOnce>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 drop-shadow-neon">
            {brand?.name} Products
          </h1>
          <p className="text-white/70 max-w-3xl mx-auto text-lg sm:text-xl mb-6">
            Explore all premium products by {brand?.name}. High-quality, exclusive, and latest car accessories.
          </p>
          <Button
            href="/products"
            variant="gradient"
            className="px-8 py-3 text-lg font-semibold shadow-neon hover:scale-105 transition-transform duration-300"
          >
            Browse All Products
          </Button>
        </Fade>
      </section>

      {/* ---------------- CATEGORY FILTER ---------------- */}
      <section className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-8 mb-8">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col gap-3 sticky top-24 w-60 flex-shrink-0">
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
        </aside>

        <div className="flex-1 flex flex-col">
          {/* Mobile Horizontal Scroll */}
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
          </div>

          {/* Products Grid */}
          <motion.div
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

            {/* Load More Button */}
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
