"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Trash2, FileText, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

export default function CartDrawer() {
  const { items, open, setOpen, updateQty, remove, count } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[90] bg-cocoa-950/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="fixed right-0 top-0 z-[95] flex h-full w-full max-w-md flex-col bg-cream"
          >
            <div className="flex items-center justify-between border-b border-cocoa-200 px-6 py-5">
              <div>
                <h3 className="font-display text-xl font-bold text-cocoa-900">
                  Ma demande de devis
                </h3>
                <p className="text-xs text-cocoa-500">
                  {count} article{count > 1 ? "s" : ""} sélectionné
                  {count > 1 ? "s" : ""}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full bg-white p-2 text-cocoa-800 transition hover:bg-cocoa-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-cocoa-300">
                  <ShoppingBag className="h-9 w-9" />
                </div>
                <p className="text-cocoa-600">
                  Votre sélection est vide. Ajoutez des produits pour demander un
                  devis professionnel.
                </p>
                <Link
                  href="/boutique"
                  onClick={() => setOpen(false)}
                  className="btn-primary"
                >
                  Découvrir la boutique
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  {items.map((i) => (
                    <motion.div
                      key={i.slug}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex gap-3 rounded-2xl bg-white p-3 shadow-soft"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-cream">
                        <Image
                          src={i.image}
                          alt={i.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold leading-tight text-cocoa-900">
                              {i.name}
                            </p>
                            <p className="text-xs text-cocoa-400">
                              {i.ref} · {i.format}
                            </p>
                          </div>
                          <button
                            onClick={() => remove(i.slug)}
                            className="text-cocoa-300 transition hover:text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full bg-cream p-1">
                            <button
                              onClick={() => updateQty(i.slug, i.qty - 1)}
                              className="rounded-full bg-white p-1 text-cocoa-700 shadow-sm"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold">
                              {i.qty}
                            </span>
                            <button
                              onClick={() => updateQty(i.slug, i.qty + 1)}
                              className="rounded-full bg-white p-1 text-cocoa-700 shadow-sm"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-xs font-semibold text-gold-600">
                            Prix sur devis
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-cocoa-200 bg-white px-6 py-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-cocoa-600">Total estimé</span>
                    <span className="font-display text-lg font-bold text-cocoa-900">
                      Sur devis
                    </span>
                  </div>
                  <Link
                    href="/contact?type=devis"
                    onClick={() => setOpen(false)}
                    className="btn-primary w-full"
                  >
                    <FileText className="h-4 w-4" />
                    Demander mon devis
                  </Link>
                  <button
                    onClick={() => setOpen(false)}
                    className="btn-outline w-full"
                  >
                    Continuer mes achats
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
