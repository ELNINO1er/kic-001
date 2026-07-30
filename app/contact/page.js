import { Suspense } from "react";
import ContactClient from "@/components/ContactClient";

export const metadata = {
  title: "Contact & devis — KIC",
  description:
    "Contactez KIC pour un devis professionnel, un échantillon gratuit ou de la documentation technique sur nos produits cacao.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="container-kic py-32 text-center text-cocoa-500">Chargement…</div>}>
      <ContactClient />
    </Suspense>
  );
}
