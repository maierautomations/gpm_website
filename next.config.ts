import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statischer Export (PRD §8.1/§8.7): hält beide Hosting-Optionen offen.
  // Fällt die Entscheidung in Phase 7 auf Vercel, kann diese Zeile entfallen –
  // bis dahin erzwingt sie, dass nichts Export-Inkompatibles einzieht.
  output: "export",
  // Statischer Export hat keinen Image-Optimizer; die Bild-Pipeline
  // (scripts/bilder-optimieren.mjs) liefert bereits fertige Größen (PRD §8.3).
  images: {
    unoptimized: true,
  },
  // 301-Redirects der alten WordPress-URLs (PRD §8.6).
  // Hosting-Entscheidung (Phase 7): Cloudflare Pages. Produktiv gilt
  // deshalb `public/_redirects` – bei `output: 'export'` greift diese
  // Liste nicht. Sie bleibt als Spiegel für `next dev`; Änderungen immer
  // in beiden Dateien nachziehen.
  async redirects() {
    return [
      {
        source: "/unser-hauptstandort/delizioso-menu/",
        destination: "/speisekarte",
        permanent: true,
      },
      {
        source: "/unser-hauptstandort/angebotskalender/",
        destination: "/angebote",
        permanent: true,
      },
      {
        source: "/unser-hauptstandort/:rest*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/seite-unter-bearbeitung/",
        destination: "/",
        permanent: true,
      },
      // /kontakt/ und /impressum/ (alte Trailing-Slash-URLs) leitet Next
      // ohne `trailingSlash` ohnehin auf /kontakt bzw. /impressum um –
      // hier trotzdem explizit, damit die PRD-§8.6-Liste vollständig ist.
      { source: "/kontakt/", destination: "/kontakt", permanent: true },
      { source: "/impressum/", destination: "/impressum", permanent: true },
    ];
  },
};

export default nextConfig;
