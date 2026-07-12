/**
 * Bild-Pipeline (PRD §8.3):
 * Liest Originale aus assets/originale/{laden,essen,event,team}/ und
 * erzeugt pro Bild AVIF + WebP + JPEG-Fallback in 3 Breiten
 * (480/960/1600) nach public/bilder/<ordner>/<name>-<breite>.<ext>.
 *
 * - scans/ wird übersprungen (nur Referenz, wird nie deployed).
 * - Bereits vorhandene Ausgaben werden übersprungen (schneller Re-Run).
 *
 * Aufruf: node scripts/bilder-optimieren.mjs [--force]
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const QUELLE = "assets/originale";
const ZIEL = "public/bilder";
const BREITEN = [480, 960, 1600];
const ERLAUBT = new Set([".jpg", ".jpeg", ".png"]);
const UEBERSPRINGEN = new Set(["scans"]);
const FORCE = process.argv.includes("--force");

const formate = [
  { ext: "avif", optionen: { quality: 55 } },
  { ext: "webp", optionen: { quality: 75 } },
  { ext: "jpg", optionen: { quality: 78, mozjpeg: true } },
];

/**
 * Hero-Budget (PRD §8.3): größte Variante < 200 KB. Das detailreiche
 * Hero-Bild reißt es mit den Standard-Qualitäten (jpg 1600 = 334 KB),
 * deshalb hier pro "<ordner>/<basisname>" → Breite → Format eine
 * niedrigere Qualität (gemessen: q50 ≈ 195/199 KB).
 */
const QUALITAET_OVERRIDES = {
  "essen/schwenkgrill-voll": {
    1600: { jpg: 50, webp: 50 },
  },
};

async function existiert(datei) {
  try {
    await stat(datei);
    return true;
  } catch {
    return false;
  }
}

async function optimiereBild(quellDatei, zielOrdner, basisName) {
  const original = sharp(quellDatei).rotate(); // EXIF-Rotation einbacken
  const meta = await original.metadata();
  let erzeugt = 0;

  for (const breite of BREITEN) {
    // Nie über Originalgröße hinaus skalieren
    if (meta.width && breite > meta.width && breite !== BREITEN[0]) continue;

    for (const format of formate) {
      const zielDatei = path.join(
        zielOrdner,
        `${basisName}-${breite}.${format.ext}`,
      );
      if (!FORCE && (await existiert(zielDatei))) continue;

      const schluessel = `${path.basename(zielOrdner)}/${basisName}`;
      const quality =
        QUALITAET_OVERRIDES[schluessel]?.[breite]?.[format.ext] ??
        format.optionen.quality;
      const optionen = { ...format.optionen, quality };

      const pipeline = original.clone().resize({ width: breite });
      if (format.ext === "avif") pipeline.avif(optionen);
      if (format.ext === "webp") pipeline.webp(optionen);
      if (format.ext === "jpg") pipeline.jpeg(optionen);
      await pipeline.toFile(zielDatei);
      erzeugt++;
    }
  }
  return erzeugt;
}

async function main() {
  const ordner = (await readdir(QUELLE, { withFileTypes: true }))
    .filter((e) => e.isDirectory() && !UEBERSPRINGEN.has(e.name))
    .map((e) => e.name);

  let bilder = 0;
  let dateien = 0;

  for (const unterordner of ordner) {
    const quellOrdner = path.join(QUELLE, unterordner);
    const zielOrdner = path.join(ZIEL, unterordner);
    await mkdir(zielOrdner, { recursive: true });

    const eintraege = await readdir(quellOrdner);
    for (const datei of eintraege) {
      const endung = path.extname(datei).toLowerCase();
      if (!ERLAUBT.has(endung)) continue;

      const basisName = path.basename(datei, endung);
      try {
        const erzeugt = await optimiereBild(
          path.join(quellOrdner, datei),
          zielOrdner,
          basisName,
        );
        bilder++;
        dateien += erzeugt;
        if (erzeugt > 0) {
          console.log(`✓ ${unterordner}/${datei} → ${erzeugt} Dateien`);
        }
      } catch (fehler) {
        // Defekte Quelldatei überspringen statt Abbruch (z. B. kaputtes PNG)
        console.warn(
          `✗ ${unterordner}/${datei} übersprungen: ${fehler.message}`,
        );
      }
    }
  }

  console.log(`\nFertig: ${bilder} Bilder verarbeitet, ${dateien} Dateien erzeugt.`);
}

main().catch((fehler) => {
  console.error(fehler);
  process.exit(1);
});
