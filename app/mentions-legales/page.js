import { company } from "@/lib/company";

export const metadata = {
  title: "Mentions légales — KIC",
  description: "Informations légales de KIC — Konan Industrie et Chocolaterie.",
};

const rows = [
  ["Raison sociale", `${company.name} — ${company.fullName}`],
  ["Forme juridique", "SAS — Société par Actions Simplifiée"],
  ["Date de création", company.founded],
  ["Président", company.president],
  ["Pays d'immatriculation", company.country],
  [
    "Siège social",
    `${company.address.street}, ${company.address.zip} ${company.address.city}, ${company.address.country}`,
  ],
  ["Téléphone", company.phone],
  ["Activité", company.activity],
];

const pending = [
  "Adresse e-mail professionnelle",
  "Numéro SIREN / SIRET",
  "Numéro de TVA intracommunautaire",
  "Capital social",
  "Numéro RCS",
  "Nom de domaine officiel",
  "Coordonnées bancaires professionnelles",
  "Conditions générales de vente",
  "Politique de confidentialité définitive",
];

export default function MentionsLegalesPage() {
  return (
    <>
      <section className="bg-cocoa-950 py-16 text-cream">
        <div className="container-kic">
          <p className="eyebrow mb-2 text-gold-400">Informations juridiques</p>
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            Mentions légales
          </h1>
        </div>
      </section>

      <section className="container-kic py-14">
        <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-3xl border border-cocoa-100">
            {rows.map(([k, v], i) => (
              <div
                key={k}
                className={`grid gap-1 px-6 py-4 sm:grid-cols-[220px_1fr] ${
                  i % 2 ? "bg-cream" : "bg-white"
                }`}
              >
                <dt className="text-sm font-semibold text-cocoa-500">{k}</dt>
                <dd className="text-cocoa-900">{v}</dd>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-cream p-8">
            <h2 className="font-display text-2xl font-bold text-cocoa-900">
              Informations à venir
            </h2>
            <p className="mt-2 text-sm text-cocoa-500">
              Les éléments suivants seront publiés dès qu'ils seront officiellement
              disponibles :
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {pending.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2 text-sm text-cocoa-700"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
