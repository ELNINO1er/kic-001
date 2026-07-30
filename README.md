# KIC — Konan Industrie et Chocolaterie

Site e-commerce B2B (Next.js 14 · Tailwind CSS · Framer Motion) pour la
distribution de produits cacao semi-finis durables.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de production : `npm run build && npm start`

## Structure

- `app/` — pages (App Router) : accueil, `/boutique`, `/produit/[slug]`, `/a-propos`, `/contact`, `/mentions-legales`
- `components/` — Header, Footer, panier/devis, cartes produits, sections d'accueil (`components/home/`)
- `lib/` — données : `company.js` (identité, chaîne de valeur, engagements) et `products.js` (catalogue + catégories)
- `public/img/` — visuels KIC (logo, produits, dirigeant, vidéo)

## Fonctionnalités

- Page d'accueil animée : hero, catégories, produits phares, meilleures ventes,
  bannières promo, chaîne de valeur avec vidéo, statistiques, CTA
- Catalogue filtrable par catégorie + recherche + tri
- Fiches produits : galerie, conditionnements, onglets (description / usages / caractéristiques)
- Panier « demande de devis » (persisté en localStorage) → formulaire de contact
- Formulaire multi-type : devis / échantillon / documentation / information
- Prix « Sur devis », quantités minimales, tarifs par volume (B2B)
- Responsive, mega-menu, menu mobile, barre de progression de défilement

## À compléter avant mise en ligne

Voir `/mentions-legales` : e-mail pro, SIREN/SIRET, TVA, capital, RCS, prix réels,
stocks, délais, CGV, prestataire de paiement, etc. (non inventés à dessein).
