"use client";

import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Award, Truck } from "lucide-react";
import { features } from "@/lib/company";

const icons = { Leaf, ShieldCheck, Award, Truck };

export default function FeaturesBar() {
  return (
    <section className="relative z-20 -mt-6">
      <div className="container-kic">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-cocoa-100 bg-cocoa-100 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex items-center gap-4 bg-white p-6 transition hover:bg-cream"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cocoa-100 text-cocoa-700 transition group-hover:bg-gold-500 group-hover:text-cocoa-950">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-cocoa-900">{f.title}</p>
                  <p className="text-xs text-cocoa-500">{f.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
