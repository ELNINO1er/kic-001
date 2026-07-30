"use client";

import { motion } from "framer-motion";
import { clients } from "@/lib/company";
import Reveal from "../Reveal";

const stats = [
  { value: "6", label: "Gammes de produits cacao" },
  { value: "100%", label: "Traçabilité des lots" },
  { value: "7+", label: "Marchés européens visés" },
  { value: "B2B", label: "Approvisionnement professionnel" },
];

export default function Clients() {
  return (
    <section className="container-kic py-20">
      {/* Stats */}
      <div className="grid gap-6 rounded-3xl bg-gradient-to-br from-cocoa-50 to-cream p-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <div className="font-display text-4xl font-bold gradient-text sm:text-5xl">
              {s.value}
            </div>
            <p className="mt-1 text-sm text-cocoa-500">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Clients */}
      <Reveal className="mt-16 text-center">
        <p className="eyebrow mb-3">Ils nous font confiance</p>
        <h2 className="font-display text-3xl font-bold text-cocoa-950 sm:text-4xl">
          Au service des professionnels européens
        </h2>
      </Reveal>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {clients.map((c, i) => (
          <motion.span
            key={c}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="rounded-full border border-cocoa-200 bg-white px-5 py-2.5 text-sm font-medium text-cocoa-700 transition hover:border-gold-400 hover:text-gold-600"
          >
            {c}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
