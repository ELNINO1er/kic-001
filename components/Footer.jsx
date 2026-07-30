"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Send,
  Leaf,
  ShieldCheck,
  CreditCard,
} from "lucide-react";
import { company, paymentMethods } from "@/lib/company";
import { categories } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-cocoa-950 text-cream/80">
      <div className="bg-grain absolute inset-0 opacity-40" />

      {/* Newsletter strip */}
      <div className="relative border-b border-white/10">
        <div className="container-kic grid gap-8 py-12 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="font-display text-3xl font-bold text-cream">
              Restons connectés
            </h3>
            <p className="mt-2 max-w-md text-cream/60">
              Recevez nos disponibilités, nouveaux lots et actualités de la
              filière cacao durable.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full items-center gap-2 rounded-full bg-white/10 p-1.5 backdrop-blur"
          >
            <input
              type="email"
              required
              placeholder="Votre e-mail professionnel"
              className="w-full bg-transparent px-4 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
            />
            <button className="btn-gold shrink-0">
              <Send className="h-4 w-4" />
              S'inscrire
            </button>
          </form>
        </div>
      </div>

      <div className="container-kic relative grid gap-10 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/img/logo-kic-transparent.png"
              alt="KIC"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <div>
              <div className="font-display text-2xl font-bold text-cream">
                KIC
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-gold-400">
                {company.fullName}
              </div>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">
            Passerelle commerciale entre les filières cacao durables d'Afrique de
            l'Ouest et les professionnels européens.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
              <Leaf className="h-3.5 w-3.5 text-gold-400" /> Durable
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-400" /> Traçable
            </span>
          </div>
        </div>

        {/* Boutique */}
        <div>
          <h4 className="mb-4 font-semibold text-cream">Boutique</h4>
          <ul className="space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/boutique?cat=${c.slug}`}
                  className="transition hover:text-gold-400"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Entreprise */}
        <div>
          <h4 className="mb-4 font-semibold text-cream">Entreprise</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/a-propos" className="transition hover:text-gold-400">
                À propos
              </Link>
            </li>
            <li>
              <Link
                href="/a-propos#chaine-de-valeur"
                className="transition hover:text-gold-400"
              >
                Chaîne de valeur
              </Link>
            </li>
            <li>
              <Link
                href="/a-propos#engagements"
                className="transition hover:text-gold-400"
              >
                Nos engagements
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-gold-400">
                Contact & devis
              </Link>
            </li>
            <li>
              <Link
                href="/mentions-legales"
                className="transition hover:text-gold-400"
              >
                Mentions légales
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 font-semibold text-cream">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <span>
                {company.address.street}
                <br />
                {company.address.zip} {company.address.city},{" "}
                {company.address.country}
              </span>
            </li>
            <li>
              <a
                href={company.phoneLink}
                className="flex items-center gap-3 transition hover:text-gold-400"
              >
                <Phone className="h-5 w-5 shrink-0 text-gold-400" />
                {company.phone}
              </a>
            </li>
          </ul>
          <div className="mt-5">
            <p className="mb-2 flex items-center gap-1.5 text-xs text-cream/50">
              <CreditCard className="h-4 w-4" /> Paiements prévus
            </p>
            <div className="flex flex-wrap gap-1.5">
              {paymentMethods.map((p) => (
                <span
                  key={p}
                  className="rounded bg-white/10 px-2 py-1 text-[10px] font-medium"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-kic flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 md:flex-row">
          <p>
            © 2026 {company.name} — {company.fullName}. {company.legalForm}.
          </p>
          <p>
            Membre de {company.group} · Président {company.president}
          </p>
        </div>
      </div>
    </footer>
  );
}
