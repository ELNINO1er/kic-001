import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata = {
  title: "KIC — Konan Industrie et Chocolaterie | Cacao semi-fini durable",
  description:
    "KIC approvisionne et distribue en Europe des produits agricoles semi-finis issus de filières cacao durables : beurre, masse, poudre et éclats de cacao pour les professionnels.",
  keywords:
    "beurre de cacao, masse de cacao, poudre de cacao, éclats de cacao, cacao durable, B2B, chocolaterie, KIC",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <CartProvider>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
