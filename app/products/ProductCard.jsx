"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Fade } from "react-awesome-reveal";
import Button from "@/src/components/ui/Button";
import { getMediaUrl } from "@/src/lib/media";
import { StarIcon } from "@heroicons/react/24/solid";

export default function ProductCard({ product }) {
  if (!product) return null;

  const imageUrl = getMediaUrl(
    product.image || product.main_image?.image_url || product.images?.[0]?.image_url
  );

  const title = product.name || "Product";
  const price = Number(product.price) || 0;
  const discountPrice = Number(product.discount_price) || null;
  const discountPercent =
    discountPrice && price ? Math.round(((price - discountPrice) / price) * 100) : null;

  const rating = product.rating || Math.floor(Math.random() * 2) + 4;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 180, damping: 16 }}
      className="relative group rounded-2xl overflow-hidden border border-white/10 shadow-md
                 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg
                 w-full max-w-[280px] sm:max-w-[320px] mx-auto
                 transition-all duration-300"
    >
      {/* IMAGE */}
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-t-2xl">
        <Image
          src={imageUrl || "/placeholder.png"}
          alt={title}
          fill
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          unoptimized
        />
        {product.featured && (
          <span className="absolute top-2 left-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400
                           text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow-neon z-10">
            FEATURED
          </span>
        )}
        {discountPercent && (
          <span className="absolute top-2 right-2 bg-gradient-to-r from-red-400 via-pink-500 to-purple-500
                           text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-neon z-10">
            -{discountPercent}%
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="flex flex-col justify-between p-3 sm:p-4 space-y-2">
        <Fade triggerOnce direction="up">
          <h3 className="text-sm sm:text-base font-semibold tracking-tight text-white/90 line-clamp-2">
            {title}
          </h3>
        </Fade>

        {/* Type & Rating */}
        <div className="flex items-center justify-between text-[10px] sm:text-xs text-neutral-300/70">
          <span className="uppercase tracking-wide">{product.type || "Accessory"}</span>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon
                key={i}
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${i < rating ? "text-cyan-400" : "text-neutral-500/40"}`}
              />
            ))}
          </div>
        </div>

        {/* Price + View Button */}
        <div className="flex items-center justify-between mt-1">
          <div className="text-sm sm:text-base">
            {discountPrice ? (
              <>
                <span className="line-through text-neutral-400/70 mr-1">
                  Rs {price.toLocaleString("en-PK")}
                </span>
                <span className="text-cyan-400 font-semibold">
                  Rs {discountPrice.toLocaleString("en-PK")}
                </span>
              </>
            ) : (
              <span className="text-white font-semibold">
                Rs {price.toLocaleString("en-PK")}
              </span>
            )}
          </div>

          {/* ✅ Fixed Link */}
          <Link
            href={`/products/${product.slug || product.id}`}
            className="ml-2 w-max"
          >
            <Button
              variant="gradient"
              className="px-3 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm rounded-full hover:shadow-neon transition-transform duration-300 hover:scale-105 cursor-pointer"
            >
              View
            </Button>
          </Link>
        </div>

        {/* Quick info badges */}
        <div className="flex flex-wrap gap-1 mt-1 text-[9px] sm:text-[10px]">
          {product.color && (
            <span className="bg-cyan-400/20 text-cyan-400 px-1 py-0.5 rounded-full">
              {product.color}
            </span>
          )}
          {product.material && (
            <span className="bg-purple-400/20 text-purple-400 px-1 py-0.5 rounded-full">
              {product.material}
            </span>
          )}
          {product.dimensions && (
            <span className="bg-magenta-400/20 text-magenta-400 px-1 py-0.5 rounded-full">
              {product.dimensions}
            </span>
          )}
        </div>
      </div>

      {/* Hover Glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-purple-400/10 to-magenta-400/10 
                   blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none"
      />
    </motion.div>
  );
}
