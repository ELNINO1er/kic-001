"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileText, FlaskConical } from "lucide-react";

export default function PromoBanners() {
  return (
    <section className="container-kic py-10">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sample request banner */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gold-500 to-cocoa-600 p-8 sm:p-10"
        >
          <div className="bg-grain absolute inset-0 opacity-30" />
          <div className="relative z-10 max-w-[60%]">
            <span className="chip bg-white/20 text-cream">Offre pro</span>
            <h3 className="mt-3 font-display text-3xl font-bold text-cream sm:text-4xl">
              Échantillon
              <br />
              gratuit
            </h3>
            <p className="mt-3 text-sm text-cream/80">
              Testez notre qualité avant de commander. Recevez un échantillon de
              beurre, masse ou poudre de cacao.
            </p>
            <Link
              href="/contact?type=echantillon"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-cocoa-950 px-5 py-2.5 text-sm font-semibold text-cream transition hover:gap-3"
            >
              <FlaskConical className="h-4 w-4" />
              Demander
            </Link>
          </div>
          <div className="absolute -right-6 bottom-0 h-56 w-56">
            <Image
              src="/img/hero-masse-cutout.png"
              alt="Masse de cacao"
              fill
              className="animate-float object-contain drop-shadow-2xl"
            />
          </div>
        </motion.div>

        {/* New collection banner */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-cocoa-950 p-8 sm:p-10"
        >
          <div className="absolute inset-0">
            <Image
              src="/img/jus-cacao-pub.png"
              alt=""
              fill
              className="object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cocoa-950 via-cocoa-950/70 to-transparent" />
          </div>
          <div className="relative z-10 max-w-[65%]">
            <span className="chip bg-gold-500 text-cocoa-950">Nouveauté 2026</span>
            <h3 className="mt-3 font-display text-3xl font-bold text-cream sm:text-4xl">
              Gamme boissons cacao
            </h3>
            <p className="mt-3 text-sm text-cream/70">
              Jus et infusions issus de la cabosse. Des ingrédients rares et
              différenciants pour la restauration.
            </p>
            <Link
              href="/boutique?cat=boissons-cacao"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-cocoa-950 transition hover:gap-3"
            >
              Découvrir
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
