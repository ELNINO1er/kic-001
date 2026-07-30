"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import SectionHeader from "../SectionHeader";
import { useCart } from "../CartContext";

export default function BestSellers() {
  const { add } = useCart();
  const best = products.filter((p) => p.bestSeller).slice(0, 3);

  return (
    <section className="container-kic py-20">
      <SectionHeader
        eyebrow="Les plus demandés"
        title="Meilleures ventes"
        linkText="Voir tous les best-sellers"
        linkHref="/boutique"
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {best.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="group flex items-center gap-5 rounded-3xl bg-gradient-to-br from-cocoa-50 to-cream p-5 card-hover"
          >
            <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl">
              <span className="absolute left-2 top-2 z-10 chip bg-gold-500 text-[10px] text-cocoa-950">
                Best-seller
              </span>
              <Image
                src={p.image}
                alt={p.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="flex-1">
              <Link href={`/produit/${p.slug}`}>
                <h3 className="font-display text-xl font-bold text-cocoa-900 transition group-hover:text-gold-600">
                  {p.name}
                </h3>
              </Link>
              <div className="mt-1 flex items-center gap-1">
                {[...Array(5)].map((_, s) => (
                  <Star
                    key={s}
                    className="h-3.5 w-3.5 fill-gold-400 text-gold-400"
                  />
                ))}
                <span className="ml-1 text-xs text-cocoa-400">
                  ({p.reviews})
                </span>
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-cocoa-500">
                {p.short}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-display text-lg font-bold text-cocoa-900">
                  {p.priceLabel}
                </span>
                <button
                  onClick={() => add(p)}
                  className="inline-flex items-center gap-1 rounded-full bg-cocoa-900 px-4 py-2 text-xs font-semibold text-cream transition hover:bg-gold-500 hover:text-cocoa-950"
                >
                  Ajouter
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
