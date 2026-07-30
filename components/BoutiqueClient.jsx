"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Grid2x2, LayoutList } from "lucide-react";
import { products, categories } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function BoutiqueClient() {
  const params = useSearchParams();
  const initialCat = params.get("cat") || "all";
  const [cat, setCat] = useState(initialCat);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");

  useEffect(() => {
    setCat(params.get("cat") || "all");
  }, [params]);

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.short.toLowerCase().includes(query.toLowerCase()))
    );
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "name")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [cat, query, sort]);

  return (
    <>
      {/* Hero band */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white py-14">
        <div className="bg-grain absolute inset-0 opacity-50" />
        <div className="container-kic relative">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-2"
          >
            Catalogue professionnel
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display text-4xl font-bold text-cocoa-950 sm:text-5xl"
          >
            Nos produits cacao
          </motion.h1>
          <p className="mt-3 max-w-xl text-cocoa-600">
            Beurre, masse, poudre, éclats et boissons de cacao — traçables et de
            qualité constante pour les professionnels.
          </p>
        </div>
      </section>

      <section className="container-kic py-10">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-3xl border border-cocoa-100 bg-white p-5">
              <div className="mb-4 flex items-center gap-2 text-cocoa-900">
                <SlidersHorizontal className="h-4 w-4 text-gold-600" />
                <span className="font-semibold">Catégories</span>
              </div>
              <div className="flex flex-col gap-1">
                <FilterBtn
                  active={cat === "all"}
                  onClick={() => setCat("all")}
                  label="Tous les produits"
                  count={products.length}
                />
                {categories.map((c) => (
                  <FilterBtn
                    key={c.slug}
                    active={cat === c.slug}
                    onClick={() => setCat(c.slug)}
                    label={c.name}
                    count={products.filter((p) => p.category === c.slug).length}
                  />
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-cocoa-950 p-5 text-cream">
                <p className="font-display text-lg font-bold">Besoin d'un devis ?</p>
                <p className="mt-1 text-sm text-cream/60">
                  Tarifs par volume sur demande.
                </p>
                <a
                  href="/contact?type=devis"
                  className="btn-gold mt-4 w-full text-xs"
                >
                  Nous contacter
                </a>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div>
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher un produit..."
                  className="w-full rounded-full border border-cocoa-200 bg-white py-2.5 pl-11 pr-4 text-sm focus:border-gold-400 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-cocoa-500">
                  {filtered.length} produit{filtered.length > 1 ? "s" : ""}
                </span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="rounded-full border border-cocoa-200 bg-white px-4 py-2.5 text-sm focus:border-gold-400 focus:outline-none"
                >
                  <option value="popular">Populaires</option>
                  <option value="rating">Mieux notés</option>
                  <option value="name">Nom (A-Z)</option>
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-cocoa-200 py-20 text-center text-cocoa-500">
                Aucun produit ne correspond à votre recherche.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
                {filtered.map((p, i) => (
                  <ProductCard key={p.slug} product={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function FilterBtn({ active, onClick, label, count }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
        active
          ? "bg-cocoa-900 text-cream"
          : "text-cocoa-700 hover:bg-cream"
      }`}
    >
      {label}
      <span
        className={`rounded-full px-2 py-0.5 text-xs ${
          active ? "bg-white/20" : "bg-cocoa-100 text-cocoa-500"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
