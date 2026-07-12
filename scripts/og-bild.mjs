/**
 * Erzeugt das statische OG-Bild (1200×630) nach PRD §8.4:
 * Logo auf Cream mit Karo-Kante oben und unten.
 *
 * [PLATZHALTER: echtes Logo fehlt in assets/ – bis dahin dasselbe
 * Text-Logo wie im Header. Bei Logo-Lieferung hier einsetzen und
 * `node scripts/og-bild.mjs` neu laufen lassen.]
 *
 * Aufruf: node scripts/og-bild.mjs  ->  public/og.png
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Design-Tokens aus PRD §5.2 (hier als Hex, weil außerhalb von Tailwind).
const CREAM = "#FAF6EE";
const MAIER_ROT = "#C8102E";
const INK = "#1F1B16";
const INK_SOFT = "#4A443C";

const BREITE = 1200;
const HOEHE = 630;
const KARO = 26; // Kantenlänge eines Karo-Quadrats (2 Reihen wie KaroKante.tsx)

// Kein Barlow Condensed im System – enge Systemschrift als Ersatz,
// bis das echte Logo da ist (s. Platzhalter oben).
const FONT = "Arial Narrow, HelveticaNeue-CondensedBold, Arial, sans-serif";

const svg = `<svg width="${BREITE}" height="${HOEHE}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="karo" width="${KARO * 2}" height="${KARO * 2}" patternUnits="userSpaceOnUse">
      <rect width="${KARO * 2}" height="${KARO * 2}" fill="#FFFFFF" />
      <rect width="${KARO}" height="${KARO}" fill="${MAIER_ROT}" />
      <rect x="${KARO}" y="${KARO}" width="${KARO}" height="${KARO}" fill="${MAIER_ROT}" />
    </pattern>
  </defs>

  <rect width="${BREITE}" height="${HOEHE}" fill="${CREAM}" />

  <!-- Karo-Kante oben und unten (PRD §5.4) -->
  <rect x="0" y="0" width="${BREITE}" height="${KARO * 2}" fill="url(#karo)" />
  <rect x="0" y="${HOEHE - KARO * 2}" width="${BREITE}" height="${KARO * 2}" fill="url(#karo)" />

  <g text-anchor="middle" font-family="${FONT}">
    <text x="${BREITE / 2}" y="248" font-size="34" font-weight="bold" letter-spacing="6" fill="${INK_SOFT}">IMBISS IN KIEL-DIETRICHSDORF · SEIT 1968</text>
    <text x="${BREITE / 2}" y="372" font-size="104" font-weight="bold" letter-spacing="2" fill="${MAIER_ROT}">GRILL-PARTNER MAIER</text>
    <text x="${BREITE / 2}" y="460" font-size="44" font-style="italic" fill="${INK}">„Frischer geht’s nicht.“</text>
  </g>
</svg>`;

const projektRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const ziel = path.join(projektRoot, "public", "og.png");

await sharp(Buffer.from(svg)).png().toFile(ziel);
console.log(`OG-Bild geschrieben: ${ziel}`);
