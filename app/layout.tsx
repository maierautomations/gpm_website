import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { restaurantJsonLd, seitenMeta, SITE_URL } from "@/lib/seo";
import "./globals.css";

// Fonts via next/font: werden beim Build heruntergeladen und selbst
// gehostet – kein Google-CDN-Request zur Laufzeit (PRD §5.3, DSGVO §10).
const barlowCondensed = Barlow_Condensed({
  weight: ["600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const barlow = Barlow({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

// Title/Description der Startseite aus PRD §9.1; Canonicals und OG
// pro Seite über seitenMeta() (PRD §8.4).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...seitenMeta({
    titel: "Grill-Partner Maier – Imbiss in Kiel-Dietrichsdorf seit 1968",
    beschreibung:
      "Currywurst, Döner, Schnitzel & Burger am Langen Rehm 25. Täglich 11–21 Uhr, 364 Tage im Jahr. Alles auch zum Mitnehmen – frischer geht's nicht.",
    pfad: "/",
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${barlowCondensed.variable} ${barlow.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        {/* JSON-LD FastFoodRestaurant (PRD §8.4) – Geo-Koordinaten sind
            noch Platzhalter, vor Livegang aus Google Maps kopieren. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        {/* Skip-Link für Tastatur-Nutzer (PRD §8.5) */}
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-maier-rot focus:px-4 focus:py-3 focus:text-cream"
        >
          Zum Inhalt springen
        </a>
        <Header />
        <main id="inhalt" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
