import type { Metadata } from "next";
import { betrieb } from "@/lib/betrieb";

/**
 * SEO-Zentrale (PRD §8.4, §9.1): Site-URL, Metadata-Helper und JSON-LD.
 * Titles/Descriptions kommen aus PRD §9.1 und stehen in den Seiten selbst.
 */

/** Produktions-Domain – existiert bereits, aktuell noch WordPress (PRD §8.7). */
export const SITE_URL = "https://grillpartner-maier.de";

/**
 * Statisches OG-Bild, erzeugt von scripts/og-bild.mjs (PRD §8.4).
 * [PLATZHALTER: echtes Logo fehlt in assets/ – Bild nutzt das Text-Logo.
 * Bei Logo-Lieferung Skript anpassen und neu erzeugen.]
 */
const ogBild = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${betrieb.name} – Imbiss in Kiel-Dietrichsdorf seit ${betrieb.gegruendet}`,
};

/**
 * Einheitliche Metadata pro Seite: Title, Description, Canonical und
 * Open Graph. `metadataBase` steht im Root-Layout, deshalb reichen
 * hier relative Pfade.
 */
export function seitenMeta({
  titel,
  beschreibung,
  pfad,
}: {
  titel: string;
  beschreibung: string;
  pfad: string;
}): Metadata {
  return {
    title: titel,
    description: beschreibung,
    alternates: { canonical: pfad },
    openGraph: {
      type: "website",
      locale: "de_DE",
      siteName: betrieb.name,
      url: pfad,
      title: titel,
      description: beschreibung,
      images: [ogBild],
    },
  };
}

/**
 * JSON-LD `FastFoodRestaurant` nach PRD §8.4 – wird im Root-Layout
 * gerendert. Geo-Koordinaten: Langer Rehm 25 via OpenStreetMap/Photon
 * geocodiert (12.07.2026, beide Quellen identisch). Gegencheck: Werte
 * in Google Maps einfügen → Pin muss auf dem Laden landen.
 */
export const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "FastFoodRestaurant",
  name: betrieb.name,
  image: `${SITE_URL}${ogBild.url}`,
  url: SITE_URL,
  telephone: betrieb.telefon.link.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: betrieb.adresse.strasse,
    postalCode: betrieb.adresse.plz,
    addressLocality: betrieb.adresse.ort,
    addressRegion: "Schleswig-Holstein",
    addressCountry: "DE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 54.335656,
    longitude: 10.188942,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "11:00",
    closes: "21:00",
  },
  priceRange: "€",
  servesCuisine: ["Deutsch", "Döner", "Burger", "Currywurst"],
  foundingDate: String(betrieb.gegruendet),
  sameAs: [betrieb.socials.facebook, betrieb.socials.instagram],
} as const;
