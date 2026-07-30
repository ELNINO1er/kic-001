"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Phone,
  Truck,
  Sparkles,
} from "lucide-react";
import { useCart } from "./CartContext";
import { categories } from "@/lib/products";
import { company } from "@/lib/company";

const nav = [
  { label: "Accueil", href: "/" },
  { label: "Boutique", href: "/boutique" },
  { label: "Catégories", href: "/boutique", mega: true },
  { label: "À propos", href: "/a-propos" },
  { label: "Chaîne de valeur", href: "/a-propos#chaine-de-valeur" },
  { label: "Contact", href: "/contact" },
];

const announcements = [
  "Livraison en France & Europe",
  "Approvisionnement durable & traçable",
  "Demandez votre échantillon gratuit",
  "Tarifs professionnels par volume",
  "Cacao issu de filières responsables",
];

export default function Header() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement marquee */}
      <div className="relative z-40 overflow-hidden bg-cocoa-950 py-2 text-cream">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-xs font-medium">
          {[...announcements, ...announcements, ...announcements, ...announcements].map(
            (a, i) => (
              <span key={i} className="flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-gold-400" />
                {a}
              </span>
            )
          )}
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 shadow-soft backdrop-blur-xl"
            : "bg-white/70 backdrop-blur-md"
        }`}
      >
        <div className="container-kic flex items-center justify-between gap-4 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/img/logo-kic-transparent.png"
              alt="KIC"
              width={52}
              height={52}
              className="h-11 w-11 object-contain"
            />
            <div className="leading-tight">
              <div className="font-display text-xl font-bold text-cocoa-900">
                KIC
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                Chocolaterie
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) =>
              item.mega ? (
                <div
                  key={item.label}
                  onMouseEnter={() => setMega(true)}
                  onMouseLeave={() => setMega(false)}
                  className="relative"
                >
                  <button className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-cocoa-800 transition-colors hover:text-gold-600">
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mega ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group relative rounded-full px-4 py-2 text-sm font-semibold text-cocoa-800 transition-colors hover:text-gold-600"
                >
                  {item.label}
                  <span className="absolute inset-x-4 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-gold-500 transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <a
              href={company.phoneLink}
              className="hidden items-center gap-2 rounded-full border border-cocoa-200 px-3 py-2 text-xs font-semibold text-cocoa-800 transition hover:border-gold-400 xl:flex"
            >
              <Phone className="h-4 w-4 text-gold-600" />
              {company.phone}
            </a>
            <button className="rounded-full p-2.5 text-cocoa-800 transition hover:bg-cocoa-100">
              <Search className="h-5 w-5" />
            </button>
            <Link
              href="/contact"
              className="rounded-full p-2.5 text-cocoa-800 transition hover:bg-cocoa-100"
            >
              <User className="h-5 w-5" />
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="relative rounded-full p-2.5 text-cocoa-800 transition hover:bg-cocoa-100"
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-[11px] font-bold text-cocoa-950"
                >
                  {count}
                </motion.span>
              )}
            </button>
            <button
              onClick={() => setMobile(true)}
              className="rounded-full p-2.5 text-cocoa-800 transition hover:bg-cocoa-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {mega && (
            <motion.div
              onMouseEnter={() => setMega(true)}
              onMouseLeave={() => setMega(false)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full hidden border-t border-cocoa-100 bg-white/95 shadow-card backdrop-blur-xl lg:block"
            >
              <div className="container-kic grid grid-cols-3 gap-4 py-6">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/boutique?cat=${c.slug}`}
                    className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-cream"
                  >
                    <div className="relative h-16 w-16 overflow-hidden rounded-xl">
                      <Image
                        src={c.image}
                        alt={c.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-cocoa-900 group-hover:text-gold-600">
                        {c.name}
                      </div>
                      <div className="text-xs text-cocoa-500">{c.tagline}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobile && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobile(false)}
              className="fixed inset-0 z-[70] bg-cocoa-950/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 z-[80] flex h-full w-[85%] max-w-sm flex-col bg-cream p-6 lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-cocoa-900">
                  Menu
                </span>
                <button
                  onClick={() => setMobile(false)}
                  className="rounded-full bg-white p-2 text-cocoa-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {nav
                  .filter((n) => !n.mega)
                  .map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobile(false)}
                      className="rounded-xl px-4 py-3 text-lg font-semibold text-cocoa-800 transition hover:bg-white"
                    >
                      {item.label}
                    </Link>
                  ))}
              </nav>
              <div className="mt-6 border-t border-cocoa-200 pt-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold-600">
                  Catégories
                </p>
                <div className="flex flex-col gap-1">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/boutique?cat=${c.slug}`}
                      onClick={() => setMobile(false)}
                      className="rounded-xl px-4 py-2.5 text-sm font-medium text-cocoa-700 transition hover:bg-white"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
              <a
                href={company.phoneLink}
                className="btn-primary mt-auto"
              >
                <Phone className="h-4 w-4" />
                {company.phone}
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
