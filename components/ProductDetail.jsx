"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Minus,
  Plus,
  FileText,
  FlaskConical,
  Truck,
  ShieldCheck,
  MapPin,
  Package,
  Thermometer,
  ChevronRight,
} from "lucide-react";
import { useCart } from "./CartContext";
import ProductCard from "./ProductCard";

export default function ProductDetail({ product, related }) {
  const { add, setOpen } = useCart();
  const [img, setImg] = useState(product.image);
  const [qty, setQty] = useState(1);
  const [format, setFormat] = useState(product.formats[0]);
  const [tab, setTab] = useState("description");

  const specs = [
    { icon: MapPin, label: "Origine", value: product.origin },
    { icon: Package, label: "Conditionnements", value: product.formats.join(", ") },
    { icon: Thermometer, label: "Conservation", value: product.conservation },
    { icon: ShieldCheck, label: "Disponibilité", value: product.availability },
  ];

  return (
    <div className="pb-10">
      {/* Breadcrumb */}
      <div className="container-kic pt-8">
        <div className="flex items-center gap-1.5 text-sm text-cocoa-400">
          <Link href="/" className="hover:text-gold-600">
            Accueil
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/boutique" className="hover:text-gold-600">
            Boutique
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-cocoa-700">{product.name}</span>
        </div>
      </div>

      <section className="container-kic grid gap-10 py-8 lg:grid-cols-2">
        {/* Gallery */}
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-cream">
            <AnimatePresence mode="wait">
              <motion.div
                key={img}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <Image
                  src={img}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            {product.badge && (
              <span className="absolute left-5 top-5 chip bg-cocoa-900 text-cream">
                {product.badge}
              </span>
            )}
          </div>
          <div className="mt-4 flex gap-3">
            {product.gallery.map((g) => (
              <button
                key={g}
                onClick={() => setImg(g)}
                className={`relative h-20 w-20 overflow-hidden rounded-2xl border-2 transition ${
                  img === g ? "border-gold-500" : "border-transparent"
                }`}
              >
                <Image src={g} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
            {product.categoryName} · Réf. {product.ref}
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold text-cocoa-950">
            {product.name}
          </h1>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating)
                      ? "fill-gold-400 text-gold-400"
                      : "text-cocoa-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-cocoa-500">
              {product.rating} · {product.reviews} avis professionnels
            </span>
          </div>

          <p className="mt-5 text-cocoa-600">{product.short}</p>

          <div className="mt-6 flex items-end gap-3 rounded-2xl bg-cream p-5">
            <div>
              <p className="text-xs text-cocoa-500">Tarif professionnel</p>
              <p className="font-display text-3xl font-bold text-cocoa-900">
                {product.priceLabel}
              </p>
            </div>
            <span className="mb-1 rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold text-gold-700">
              Min. {product.moq}
            </span>
          </div>

          {/* Format */}
          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold text-cocoa-800">
              Conditionnement
            </p>
            <div className="flex flex-wrap gap-2">
              {product.formats.map((f) => (
                <button
                  key={f}
                  onClick={() => setFormat(f)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    format === f
                      ? "border-cocoa-900 bg-cocoa-900 text-cream"
                      : "border-cocoa-200 text-cocoa-700 hover:border-cocoa-400"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Qty + actions */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border border-cocoa-200 p-1.5">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="rounded-full bg-cream p-2 text-cocoa-700"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="rounded-full bg-cream p-2 text-cocoa-700"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={() => add({ ...product, formats: [format] }, qty)}
              className="btn-primary flex-1"
            >
              <FileText className="h-4 w-4" />
              Ajouter au devis
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <Link
              href="/contact?type=echantillon"
              className="btn-outline"
            >
              <FlaskConical className="h-4 w-4 text-gold-600" />
              Échantillon
            </Link>
            <Link href="/contact?type=doc" className="btn-outline">
              <FileText className="h-4 w-4 text-gold-600" />
              Fiche technique
            </Link>
          </div>

          {/* Trust */}
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-cocoa-100 pt-6 text-center">
            {[
              { icon: Truck, t: "Livraison Europe" },
              { icon: ShieldCheck, t: "Lots tracés" },
              { icon: FlaskConical, t: "Qualité constante" },
            ].map((x) => (
              <div key={x.t} className="flex flex-col items-center gap-1.5">
                <x.icon className="h-5 w-5 text-gold-600" />
                <span className="text-xs text-cocoa-500">{x.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="container-kic py-10">
        <div className="flex flex-wrap gap-2 border-b border-cocoa-100">
          {[
            { id: "description", label: "Description" },
            { id: "usages", label: "Usages professionnels" },
            { id: "specs", label: "Caractéristiques" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative px-5 py-3 text-sm font-semibold transition ${
                tab === t.id ? "text-cocoa-900" : "text-cocoa-400"
              }`}
            >
              {t.label}
              {tab === t.id && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-gold-500"
                />
              )}
            </button>
          ))}
        </div>

        <div className="py-8">
          {tab === "description" && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl leading-relaxed text-cocoa-600"
            >
              {product.full}
            </motion.p>
          )}
          {tab === "usages" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap gap-3"
            >
              {product.usages.map((u) => (
                <span
                  key={u}
                  className="rounded-full border border-cocoa-200 bg-white px-5 py-2.5 text-sm font-medium text-cocoa-700"
                >
                  {u}
                </span>
              ))}
            </motion.div>
          )}
          {tab === "specs" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {specs.map((s) => (
                <div
                  key={s.label}
                  className="flex items-start gap-3 rounded-2xl bg-cream p-4"
                >
                  <s.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-cocoa-400">
                      {s.label}
                    </p>
                    <p className="text-cocoa-800">{s.value}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="container-kic py-8">
          <h2 className="mb-8 font-display text-3xl font-bold text-cocoa-950">
            Vous aimerez aussi
          </h2>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
