"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Play, ArrowRight, Quote } from "lucide-react";
import { valueChain } from "@/lib/company";

export default function Story() {
  return (
    <section className="relative overflow-hidden bg-cocoa-950 py-24 text-cream">
      <div className="bg-grain absolute inset-0 opacity-30" />
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl" />

      <div className="container-kic relative grid gap-14 lg:grid-cols-2 lg:items-center">
        {/* Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 shadow-card"
        >
          <video
            src="/img/video-cacao.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur">
              <Play className="h-6 w-6 fill-cream text-cream" />
            </span>
          </div>
          <div className="absolute bottom-4 left-4 rounded-2xl bg-cocoa-950/70 px-4 py-2 backdrop-blur">
            <p className="text-xs text-cream/70">De la cabosse</p>
            <p className="font-display text-lg font-bold">à votre atelier</p>
          </div>
        </motion.div>

        {/* Value chain */}
        <div>
          <p className="eyebrow mb-3">De l'origine à la livraison</p>
          <h2 className="font-display text-4xl font-bold text-cream">
            Notre chaîne de valeur
          </h2>
          <p className="mt-4 max-w-lg text-cream/60">
            Chaque étape est pensée pour garantir traçabilité, qualité constante
            et approvisionnement responsable.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {valueChain.slice(0, 4).map((v, i) => (
              <motion.div
                key={v.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-gold-400/40 hover:bg-white/10"
              >
                <span className="font-display text-3xl font-bold text-gold-400">
                  {v.step}
                </span>
                <h4 className="mt-2 font-semibold text-cream">{v.title}</h4>
                <p className="mt-1 text-sm text-cream/50">{v.text}</p>
              </motion.div>
            ))}
          </div>

          <Link
            href="/a-propos#chaine-de-valeur"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition hover:gap-3"
          >
            Voir les 6 étapes
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
