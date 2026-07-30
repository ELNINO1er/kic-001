"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FileText, Phone } from "lucide-react";
import { company } from "@/lib/company";

export default function CTA() {
  return (
    <section className="container-kic pb-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-cocoa-800 via-cocoa-900 to-cocoa-950 px-8 py-14 text-center sm:px-14 sm:py-20"
      >
        <div className="bg-grain absolute inset-0 opacity-30" />
        <Image
          src="/img/beurre-cacao-pub.png"
          alt=""
          fill
          className="object-cover opacity-10"
        />
        <div className="relative z-10 mx-auto max-w-2xl">
          <p className="eyebrow mb-3 text-gold-400">Prêt à commander ?</p>
          <h2 className="font-display text-4xl font-bold text-cream sm:text-5xl">
            Un approvisionnement fiable
            <br />
            en produits cacao durables
          </h2>
          <p className="mt-4 text-cream/60">
            Demandez un devis professionnel ou un échantillon. Notre équipe vous
            accompagne, du premier contact à la livraison en Europe.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact?type=devis" className="btn-gold">
              <FileText className="h-4 w-4" />
              Demander un devis
            </Link>
            <a href={company.phoneLink} className="btn-outline border-white/30 bg-white/10 text-cream hover:bg-white/20">
              <Phone className="h-4 w-4" />
              {company.phone}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
