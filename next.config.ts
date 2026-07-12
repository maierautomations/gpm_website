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
  // ACHTUNG: Bei `output: 'export'` greifen sie nicht automatisch – sie
  // wirken nur, wenn in Phase 7 auf Vercel (ohne Export) gehostet wird.
  // Bei Option B (Cloudflare Pages) stattdessen als `_redirects`-Datei
  // umsetzen (PRD §8.7); die Liste hier ist dann die Vorlage.
  async redirects() {
    return [
      {
        source: "/unser-hauptstandort/delizioso-menu/",
        destination: "/speisekarte",
        permanent: true,
      },
      {
        source: "/unser-hauptstandort/angebotskalender/",
        destination: "/speisekarte",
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
