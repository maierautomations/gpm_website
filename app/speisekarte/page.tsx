import type { Metadata } from "next";
import { KaroKante } from "@/components/KaroKante";
import { KategorieNav } from "@/components/KategorieNav";
import { KategorieSchild } from "@/components/KategorieSchild";
import { Container } from "@/components/Container";
import { PreisZeile } from "@/components/PreisZeile";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { StickyCallBar } from "@/components/StickyCallBar";
import {
  formatGueltigAb,
  formatPreis,
  speisekarte,
  type Kategorie,
} from "@/lib/speisekarte";
import { seitenMeta } from "@/lib/seo";

// Title/Description aus PRD §9.1.
export const metadata: Metadata = seitenMeta({
  titel: "Speisekarte – Grill-Partner Maier Kiel",
  beschreibung:
    "Die komplette Karte mit Preisen: Currywurst, Döner, Gyros, Schnitzel, Burger, Croques & Kindermenü – dazu Warmgetränke und Maier's Softeis. Täglich 11–21 Uhr in Kiel-Dietrichsdorf.",
  pfad: "/speisekarte",
});

/**
 * Speisekarte nach PRD §6.2: Kategorien in Kartenreihenfolge aus
 * content/speisekarte.json, sticky Anker-Navigation, Kategorie-Schilder,
 * Preiszeilen mit Punktlinien, Dips-Box, Hinweisblock.
 */

/** Kategorie-Block: weiße Karte mit Karo-Kopfleiste (PRD §5.4). */
function KategorieBlock({ kategorie }: { kategorie: Kategorie }) {
  return (
    <section id={kategorie.id} className="scroll-mt-20">
      <div className="border-2 border-cream-deep bg-white">
        <KaroKante />
        <div className="px-4 py-5 md:px-8 md:py-7">
          <KategorieSchild>{kategorie.name}</KategorieSchild>
          {kategorie.beschreibung && (
            <p className="mt-3 max-w-2xl text-ink-soft">
              {kategorie.beschreibung}
            </p>
          )}
          {kategorie.hinweis && (
            <p className="mt-1 max-w-2xl text-sm text-ink-mute">
              {kategorie.hinweis}
            </p>
          )}
          {/* 2 Spalten ab md: Reihenfolge läuft spaltenweise wie auf der
              gedruckten Karte; break-inside hält Gerichte zusammen. */}
          <div className="mt-3 md:columns-2 md:gap-x-12">
            {kategorie.items.map((gericht) => (
              <div key={gericht.name} className="break-inside-avoid">
                <PreisZeile gericht={gericht} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Dips-Box (PRD §6.2): alle Soßen + Zusatz-Dip-Preise + Pro-Portion. */
function DipsBox() {
  const { dips } = speisekarte;
  return (
    <section id="dips" className="scroll-mt-20">
      <div className="border-2 border-cream-deep bg-white">
        <KaroKante />
        <div className="px-4 py-5 md:px-8 md:py-7">
          <KategorieSchild>Dips</KategorieSchild>
          <p className="mt-3 max-w-2xl text-ink-soft">
            {dips.sorten.join(" · ")}
          </p>
          <p className="mt-3 font-medium">
            Zusatz-Dip {formatPreis(dips.zusatzDipPreis)} · Extra Samuray-Soße
            (scharf) {formatPreis(dips.extraSamurayScharfPreis)}
          </p>
          <div className="mt-5 max-w-sm bg-maier-rot p-4 text-cream md:p-5">
            <p className="font-display text-xl font-semibold uppercase tracking-wide">
              Pro Portion
            </p>
            <div className="mt-2 space-y-1.5">
              {dips.proPortion.map((dip) => (
                <div key={dip.name} className="flex items-baseline gap-2">
                  <span>{dip.name}</span>
                  <span
                    aria-hidden="true"
                    className="mb-1 min-w-6 flex-1 border-b-2 border-dotted border-cream/50"
                  />
                  <span className="tabular-nums whitespace-nowrap">
                    {formatPreis(dip.preis)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Speisekarte() {
  const { meta, kategorien } = speisekarte;
  const navEintraege = [
    ...kategorien.map(({ id, name }) => ({ id, name })),
    { id: "dips", name: "Dips" },
  ];

  return (
    <>
      <Container className="py-8 md:py-12">
        <SectionEyebrow>Speisekarte 2026/2027</SectionEyebrow>
        <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-wide md:text-6xl">
          Unsere Speisekarte
        </h1>
        <p className="mt-3 text-lg text-ink-soft">
          Gültig ab {formatGueltigAb(meta.gueltigAb)} · Alle Preise inkl. MwSt.
          · Alles auch zum Mitnehmen
        </p>
      </Container>

      <KategorieNav eintraege={navEintraege} />

      <Container className="py-8">
        <div className="space-y-6 md:space-y-8">
          {kategorien.map((kategorie) => (
            <KategorieBlock key={kategorie.id} kategorie={kategorie} />
          ))}
          <DipsBox />
        </div>

        {/* Hinweisblock (PRD §6.2) */}
        <div className="mt-8 border-t border-cream-deep pt-5 text-sm text-ink-mute">
          <p>{meta.allergenHinweis}</p>
          <p className="mt-1">{meta.preisHinweis}</p>
        </div>
      </Container>

      {/* Mobile Sticky Call-Bar – Zweit-Button hier: Route statt Selbstlink */}
      <StickyCallBar zweitAktion="route" />
    </>
  );
}
