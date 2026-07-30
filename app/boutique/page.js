import { Suspense } from "react";
import BoutiqueClient from "@/components/BoutiqueClient";

export const metadata = {
  title: "Boutique — Produits cacao professionnels | KIC",
  description:
    "Catalogue KIC : beurre, masse, poudre, éclats et boissons de cacao pour les professionnels européens.",
};

export default function BoutiquePage() {
  return (
    <Suspense fallback={<div className="container-kic py-32 text-center text-cocoa-500">Chargement…</div>}>
      <BoutiqueClient />
    </Suspense>
  );
}
