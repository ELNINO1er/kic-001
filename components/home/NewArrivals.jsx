"use client";

import ProductCard from "../ProductCard";
import SectionHeader from "../SectionHeader";
import { products } from "@/lib/products";

export default function NewArrivals() {
  return (
    <section className="relative bg-cream py-20">
      <div className="container-kic">
        <SectionHeader
          eyebrow="Sélection KIC"
          title="Nos produits phares"
          linkText="Tout le catalogue"
          linkHref="/boutique"
        />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 4).map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
