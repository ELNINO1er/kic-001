import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { valueChain, engagements, markets, company } from "@/lib/company";
import {
  Sprout,
  Fingerprint,
  BadgeCheck,
  Eye,
  Scale,
  Handshake,
  Target,
  Compass,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "À propos — KIC | Konan Industrie et Chocolaterie",
  description:
    "KIC, SAS française fondée en mars 2026, passerelle commerciale entre les filières cacao durables d'Afrique de l'Ouest et les professionnels européens.",
};

const engIcons = {
  Sprout,
  Fingerprint,
  BadgeCheck,
  Eye,
  Scale,
  HandshakeIcon: Handshake,
};

const groupEntities = [
  { name: "GBCC", role: "Accompagne les producteurs, structure les organisations agricoles et soutient la certification." },
  { name: "SCMC", role: "Valorise et commercialise les produits agricoles issus des filières partenaires." },
  { name: "KIC", role: "Trading, importation, commercialisation et distribution du cacao en Europe.", active: true },
  { name: "SCMC Chocolaterie", role: "Marque, produits finis, chocolat destiné aux consommateurs et expérience client." },
];

export default function AProposPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cocoa-950 py-24 text-cream">
        <div className="bg-grain absolute inset-0 opacity-30" />
        <Image
          src="/img/masse-cacao-noir.png"
          alt=""
          fill
          className="object-cover opacity-20"
        />
        <div className="container-kic relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal>
              <p className="eyebrow mb-3 text-gold-400">Notre histoire</p>
              <h1 className="font-display text-5xl font-bold leading-tight sm:text-6xl">
                Konan Industrie
                <br />& Chocolaterie
              </h1>
              <p className="mt-6 max-w-lg text-lg text-cream/70">
                Fondée en {company.founded}, KIC est une SAS française
                spécialisée dans l'approvisionnement et la commercialisation de
                produits agricoles semi-finis issus de filières cacao durables.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["SAS française", "Cacao semi-fini", "Distribution B2B", "Membre de " + company.group].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
              <Image
                src="/img/beurre-cacao-pub.png"
                alt="Cacao KIC"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="container-kic py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-cocoa-100 bg-gradient-to-br from-cream to-white p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500 text-cocoa-950">
                <Target className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold text-cocoa-950">
                Notre mission
              </h2>
              <p className="mt-3 text-cocoa-600">
                Faciliter l'accès des petits et moyens artisans européens à un
                approvisionnement durable, fiable, régulier, compétitif et
                traçable — tout en valorisant les productions agricoles des pays
                d'origine.
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-cocoa-700">
                {["Qualité", "Transparence", "Confiance", "Traçabilité", "Continuité", "Création de valeur"].map(
                  (v) => (
                    <li key={v} className="flex items-center gap-2">
                      <BadgeCheck className="h-4 w-4 text-gold-600" />
                      {v}
                    </li>
                  )
                )}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="h-full rounded-3xl border border-cocoa-100 bg-cocoa-950 p-8 text-cream">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-gold-400">
                <Compass className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold">
                Notre vision
              </h2>
              <p className="mt-3 text-cream/70">
                Devenir un partenaire de référence en Europe pour la distribution
                de produits agricoles semi-finis durables, en contribuant à une
                chaîne de valeur plus équitable entre producteurs, organisations
                agricoles, importateurs, artisans et industriels.
              </p>
              <div className="mt-6 rounded-2xl bg-white/5 p-5">
                <p className="text-sm text-cream/50">Marchés visés</p>
                <p className="mt-2 font-medium">{markets.join(" · ")}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Group role */}
      <section className="bg-cream py-20">
        <div className="container-kic">
          <Reveal className="mb-12 text-center">
            <p className="eyebrow mb-2">{company.group}</p>
            <h2 className="font-display text-4xl font-bold text-cocoa-950">
              Le rôle de KIC dans le groupe
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa-600">
              Chaque entité intervient à une étape différente de la chaîne de
              valeur, de l'accompagnement des producteurs jusqu'au chocolat fini.
            </p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {groupEntities.map((e, i) => (
              <Reveal key={e.name} delay={i * 0.1}>
                <div
                  className={`h-full rounded-3xl border p-6 transition ${
                    e.active
                      ? "border-gold-400 bg-gradient-to-br from-gold-500 to-cocoa-600 text-cream shadow-glow"
                      : "border-cocoa-100 bg-white"
                  }`}
                >
                  <h3
                    className={`font-display text-2xl font-bold ${
                      e.active ? "text-cream" : "text-cocoa-900"
                    }`}
                  >
                    {e.name}
                  </h3>
                  <p
                    className={`mt-3 text-sm ${
                      e.active ? "text-cream/90" : "text-cocoa-500"
                    }`}
                  >
                    {e.role}
                  </p>
                  {e.active && (
                    <span className="mt-4 inline-block rounded-full bg-cocoa-950/30 px-3 py-1 text-xs font-semibold">
                      Vous êtes ici
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Value chain */}
      <section id="chaine-de-valeur" className="container-kic scroll-mt-24 py-20">
        <Reveal className="mb-12">
          <p className="eyebrow mb-2">De l'origine à la livraison</p>
          <h2 className="font-display text-4xl font-bold text-cocoa-950">
            Notre chaîne de valeur
          </h2>
        </Reveal>
        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {valueChain.map((v, i) => (
            <Reveal key={v.step} delay={(i % 3) * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-cocoa-100 bg-white p-7 transition hover:border-gold-400 hover:shadow-card">
                <span className="font-display text-6xl font-bold text-cocoa-100 transition group-hover:text-gold-400/40">
                  {v.step}
                </span>
                <h3 className="-mt-4 font-display text-xl font-bold text-cocoa-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-cocoa-500">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Engagements */}
      <section id="engagements" className="bg-cocoa-950 py-20 text-cream scroll-mt-24">
        <div className="container-kic">
          <Reveal className="mb-12 text-center">
            <p className="eyebrow mb-2 text-gold-400">Nos valeurs</p>
            <h2 className="font-display text-4xl font-bold">Nos engagements</h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {engagements.map((e, i) => {
              const Icon = engIcons[e.icon] || BadgeCheck;
              return (
                <Reveal key={e.title} delay={(i % 3) * 0.1}>
                  <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:border-gold-400/40 hover:bg-white/10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/20 text-gold-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-semibold">{e.title}</h3>
                    <p className="mt-2 text-sm text-cream/50">{e.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* President */}
      <section className="container-kic py-20">
        <Reveal>
          <div className="grid items-center gap-10 rounded-[2rem] bg-gradient-to-br from-cream to-cocoa-50 p-8 lg:grid-cols-[320px_1fr] lg:p-12">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-3xl shadow-card">
              <Image
                src="/img/dirigeant.jpg"
                alt={company.president}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="eyebrow mb-3">Le mot du président</p>
              <blockquote className="font-display text-2xl font-medium leading-relaxed text-cocoa-900 sm:text-3xl">
                « Notre ambition est de bâtir une passerelle durable entre les
                producteurs de cacao d'Afrique de l'Ouest et les artisans
                européens — fondée sur la qualité, la transparence et la
                confiance. »
              </blockquote>
              <div className="mt-6">
                <p className="font-semibold text-cocoa-900">{company.president}</p>
                <p className="text-sm text-cocoa-500">
                  Président — {company.name}, {company.legalForm}
                </p>
              </div>
              <Link href="/contact" className="btn-primary mt-8">
                Nous contacter
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
