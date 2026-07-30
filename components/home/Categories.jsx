"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/products";
import SectionHeader from "../SectionHeader";

export default function Categories() {
  return (
    <section className="container-kic py-20">
      <SectionHeader
        eyebrow="Nos gammes"
        title="Explorez par catégorie"
        linkText="Voir toute la boutique"
        linkHref="/boutique"
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((c, i) => (
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
          >
            <Link
              href={`/boutique?cat=${c.slug}`}
              className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl p-4"
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(max-width: 768px) 50vw, 16vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-950/85 via-cocoa-950/20 to-transparent" />
              <div className="relative">
                <p className="text-[11px] font-medium uppercase tracking-wider text-gold-400">
                  {c.tagline}
                </p>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold leading-tight text-cream">
                    {c.name}
                  </h3>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-cream backdrop-blur transition group-hover:bg-gold-500 group-hover:text-cocoa-950">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
