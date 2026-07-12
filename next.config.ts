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
  // 301-Redirects der alten WordPress-URLs (PRD §8.6) folgen in Phase 7 –
  // der Mechanismus hängt vom Hoster ab (next.config.ts vs. _redirects).
};

export default nextConfig;
