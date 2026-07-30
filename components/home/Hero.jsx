"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star, Sparkles } from "lucide-react";

const floatCards = [
  {
    name: "Poudre de cacao",
    price: "Sur devis",
    img: "/img/poudre-cacao-01.png",
    className: "left-0 top-10",
    delay: 0.4,
  },
  {
    name: "Masse de cacao",
    price: "Sur devis",
    img: "/img/masse-cacao-01.png",
    className: "right-2 top-4",
    delay: 0.6,
  },
  {
    name: "Beurre de cacao",
    price: "Sur devis",
    img: "/img/beurre-cacao-pub.png",
    className: "bottom-6 right-8",
    delay: 0.8,
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream via-cocoa-50 to-white">
      <div className="bg-grain absolute inset-0 opacity-60" />
      {/* Decorative blobs */}
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-gold-400/20 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cocoa-500/20 blur-3xl" />

      <div className="container-kic relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/70 px-4 py-1.5 text-xs font-semibold text-cocoa-800 backdrop-blur"
          >
            <Sparkles className="h-4 w-4 text-gold-500" />
            Cacao durable · Filières responsables d'Afrique de l'Ouest
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl font-bold leading-[1.05] text-cocoa-950 sm:text-6xl lg:text-7xl"
          >
            Le cacao{" "}
            <span className="gradient-text">d'exception</span>
            <br />
            pour les professionnels
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-lg text-lg text-cocoa-600"
          >
            Beurre, masse, poudre et éclats de cacao — traçables et de qualité
            constante. KIC approvisionne et distribue en Europe pour les artisans
            et industriels.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link href="/boutique" className="btn-primary group">
              Découvrir la boutique
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact?type=echantillon" className="btn-outline group">
              <Play className="h-4 w-4 text-gold-600" />
              Demander un échantillon
            </Link>
          </motion.div>

          {/* Trust */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {["home-1.png", "home-2.png", "dirigeant.jpg", "masse-cacao.jpg"].map(
                (img) => (
                  <div
                    key={img}
                    className="h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-cream"
                  >
                    <Image
                      src={`/img/${img}`}
                      alt=""
                      width={40}
                      height={40}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )
              )}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <p className="text-sm text-cocoa-600">
                Partenaire des artisans & industriels européens
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right visual */}
        <div className="relative h-[420px] sm:h-[520px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {/* Rotating ring */}
            <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 animate-spinSlow rounded-full border border-dashed border-cocoa-300/60 sm:h-[460px] sm:w-[460px]" />
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cocoa-700 to-cocoa-950 shadow-glow sm:h-[360px] sm:w-[360px]" />
            <div className="absolute left-1/2 top-1/2 h-[360px] w-[280px] -translate-x-1/2 -translate-y-1/2 overflow-hidden sm:h-[440px] sm:w-[340px]">
              <Image
                src="/img/hero-poudre-cutout.png"
                alt="Poudre de cacao KIC"
                fill
                priority
                className="animate-float object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Floating product cards */}
          {floatCards.map((c) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: c.delay }}
              whileHover={{ scale: 1.06, y: -4 }}
              className={`absolute z-10 flex w-40 items-center gap-2.5 rounded-2xl bg-white/90 p-2.5 shadow-card backdrop-blur ${c.className}`}
            >
              <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-cream">
                <Image src={c.img} alt={c.name} fill className="object-cover" />
              </div>
              <div>
                <p className="text-xs font-semibold leading-tight text-cocoa-900">
                  {c.name}
                </p>
                <p className="text-[11px] font-bold text-gold-600">{c.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
