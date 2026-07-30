"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Plus, Eye, Heart } from "lucide-react";
import { useCart } from "./CartContext";

export default function ProductCard({ product, index = 0 }) {
  const { add } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-cocoa-100 bg-white card-hover"
    >
      {/* Badge */}
      {product.badge && (
        <span className="absolute left-4 top-4 z-10 chip bg-cocoa-900 text-cream">
          {product.badge}
        </span>
      )}
      <button className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-2 text-cocoa-500 opacity-0 backdrop-blur transition-all duration-300 hover:text-red-500 group-hover:opacity-100">
        <Heart className="h-4 w-4" />
      </button>

      {/* Image */}
      <Link
        href={`/produit/${product.slug}`}
        className="relative aspect-square overflow-hidden bg-cream"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa-950/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 flex translate-y-4 items-center justify-center gap-2 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="btn bg-white/90 px-4 py-2 text-xs text-cocoa-900 backdrop-blur">
            <Eye className="h-4 w-4" /> Voir le produit
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
          {product.categoryName}
        </span>
        <Link href={`/produit/${product.slug}`}>
          <h3 className="mt-1 font-semibold leading-tight text-cocoa-900 transition group-hover:text-gold-600">
            {product.name}
          </h3>
        </Link>
        <div className="mt-1.5 flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${
                i < Math.round(product.rating)
                  ? "fill-gold-400 text-gold-400"
                  : "text-cocoa-200"
              }`}
            />
          ))}
          <span className="ml-1 text-xs text-cocoa-400">({product.reviews})</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <div>
            <span className="font-display text-lg font-bold text-cocoa-900">
              {product.priceLabel}
            </span>
            <p className="text-[11px] text-cocoa-400">Min. {product.moq}</p>
          </div>
          <button
            onClick={() => add(product)}
            aria-label="Ajouter au devis"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-cocoa-900 text-cream transition-all duration-300 hover:scale-110 hover:bg-gold-500 hover:text-cocoa-950"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
