"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function SectionHeader({
  eyebrow,
  title,
  linkText,
  linkHref,
  center = false,
}) {
  return (
    <div
      className={`mb-10 flex flex-col gap-4 ${
        center
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div>
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-2"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="font-display text-3xl font-bold text-cocoa-950 sm:text-4xl"
        >
          {title}
        </motion.h2>
      </div>
      {linkText && (
        <Link
          href={linkHref}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-cocoa-700 transition hover:text-gold-600"
        >
          {linkText}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
