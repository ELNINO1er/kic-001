"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Building2,
  FileText,
  FlaskConical,
  FileDown,
  Mail,
  Send,
  CheckCircle2,
} from "lucide-react";
import { company } from "@/lib/company";

const requestTypes = [
  { id: "devis", label: "Demande de devis", icon: FileText },
  { id: "echantillon", label: "Échantillon gratuit", icon: FlaskConical },
  { id: "doc", label: "Documentation", icon: FileDown },
  { id: "info", label: "Information", icon: Mail },
];

export default function ContactClient() {
  const params = useSearchParams();
  const [type, setType] = useState("devis");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const t = params.get("type");
    if (t && requestTypes.some((r) => r.id === t)) setType(t);
  }, [params]);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white py-16">
        <div className="bg-grain absolute inset-0 opacity-50" />
        <div className="container-kic relative text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-2"
          >
            Parlons de votre projet
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display text-4xl font-bold text-cocoa-950 sm:text-5xl"
          >
            Contact & devis professionnels
          </motion.h1>
          <p className="mx-auto mt-3 max-w-xl text-cocoa-600">
            Devis, échantillon ou documentation technique — notre équipe vous
            répond rapidement.
          </p>
        </div>
      </section>

      <section className="container-kic grid gap-8 py-14 lg:grid-cols-[1fr_1.4fr]">
        {/* Info side */}
        <div className="space-y-4">
          <div className="rounded-3xl bg-cocoa-950 p-8 text-cream">
            <h2 className="font-display text-2xl font-bold">Coordonnées</h2>
            <div className="mt-6 space-y-5">
              <InfoRow icon={Building2} title={company.fullName}>
                {company.legalForm}
              </InfoRow>
              <InfoRow icon={MapPin} title="Adresse">
                {company.address.street}
                <br />
                {company.address.zip} {company.address.city},{" "}
                {company.address.country}
              </InfoRow>
              <a href={company.phoneLink} className="block">
                <InfoRow icon={Phone} title="Téléphone" hover>
                  {company.phone}
                </InfoRow>
              </a>
            </div>
            <div className="mt-8 rounded-2xl bg-white/5 p-5 text-sm text-cream/60">
              <p className="font-semibold text-gold-400">Bon à savoir</p>
              <p className="mt-1">
                L'adresse e-mail professionnelle et les horaires seront
                communiqués prochainement. En attendant, contactez-nous par
                téléphone ou via ce formulaire.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-cocoa-100">
            <iframe
              title="Carte KIC Nice"
              src="https://www.openstreetmap.org/export/embed.html?bbox=7.25%2C43.68%2C7.30%2C43.71&layer=mapnik&marker=43.695%2C7.271"
              className="h-64 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        {/* Form */}
        <div className="rounded-3xl border border-cocoa-100 bg-white p-8 shadow-soft">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-cocoa-900">
                Demande envoyée !
              </h3>
              <p className="mt-2 max-w-sm text-cocoa-500">
                Merci. Notre équipe reviendra vers vous dans les meilleurs délais.
              </p>
              <button
                onClick={() => setSent(false)}
                className="btn-outline mt-6"
              >
                Nouvelle demande
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <p className="mb-3 text-sm font-semibold text-cocoa-800">
                Type de demande
              </p>
              <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {requestTypes.map((r) => (
                  <button
                    type="button"
                    key={r.id}
                    onClick={() => setType(r.id)}
                    className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center text-xs font-medium transition ${
                      type === r.id
                        ? "border-gold-400 bg-cream text-cocoa-900"
                        : "border-cocoa-100 text-cocoa-500 hover:border-cocoa-300"
                    }`}
                  >
                    <r.icon
                      className={`h-5 w-5 ${
                        type === r.id ? "text-gold-600" : "text-cocoa-400"
                      }`}
                    />
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nom & prénom" name="name" required />
                <Field label="Entreprise" name="company" required />
                <Field label="E-mail" name="email" type="email" required />
                <Field label="Téléphone" name="phone" type="tel" />
                <Field label="Activité (chocolatier, pâtissier…)" name="activity" />
                <Field label="Pays" name="country" />
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-sm font-medium text-cocoa-700">
                  Produits & volumes souhaités
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Ex : Beurre de cacao — 200 kg / mois, Poudre de cacao — 50 kg…"
                  className="w-full rounded-2xl border border-cocoa-200 px-4 py-3 text-sm focus:border-gold-400 focus:outline-none"
                />
              </div>

              <label className="mt-4 flex items-start gap-2 text-xs text-cocoa-500">
                <input type="checkbox" required className="mt-0.5" />
                J'accepte que mes données soient utilisées pour traiter ma
                demande.
              </label>

              <button type="submit" className="btn-primary mt-6 w-full">
                <Send className="h-4 w-4" />
                Envoyer ma demande
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function InfoRow({ icon: Icon, title, children, hover }) {
  return (
    <div
      className={`flex items-start gap-4 ${
        hover ? "transition hover:text-gold-400" : ""
      }`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-400">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-sm text-cream/60">{children}</p>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", required }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-cocoa-700">
        {label} {required && <span className="text-gold-600">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-2xl border border-cocoa-200 px-4 py-2.5 text-sm focus:border-gold-400 focus:outline-none"
      />
    </div>
  );
}
