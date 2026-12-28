import type { Metadata } from "next";
import { AngebotsListe } from "@/components/AngebotsListe";
import { Container } from "@/components/Container";
import { KaroKante } from "@/components/KaroKante";
import { KategorieNav } from "@/components/KategorieNav";
import { KategorieSchild } from "@/components/KategorieSchild";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { DieseWocheBox, WochenKalender } from "@/components/WochenKalender";
import { betrieb } from "@/lib/betrieb";
import { seitenMeta } from "@/lib/seo";
import {
  KALENDER_JAHR,
  kalenderWochen,
  wochenThemen,
  type WochenThema,
} from "@/lib/wochenangebote";

export const metadata: Metadata = seitenMeta({
  titel: "Wochenangebote – jeden Montag ein neues Thema | Grill-Partner Maier",
  beschreibung:
    `Acht Themenwochen im festen Wechsel: Burger, Fleischteller, Hähnchen, Schweine, Türkische, Croque, Wurst und Boxen Woche – mit allen Angeboten, Preisen und dem Kalender ${KALENDER_JAHR}.`,
  pfad: "/angebote",
});

/**
 * Angebote nach den Plakat-Scans: „Diese Woche“-Box, die 8 Themenwochen
 * als Speisekarten-Blöcke und der Jahreskalender. Daten + Zyklus-Logik
 * in content/wochenangebote.json und lib/wochenangebote.ts.
 */

/** Themen-Block: weiße Karte mit Karo-Kopfleiste, wie auf /speisekarte. */
function ThemenBlock({ thema }: { thema: WochenThema }) {
  return (
    <section id={thema.id} className="scroll-mt-20">
      <div className="border-2 border-cream-deep bg-white">
        <KaroKante />
        <div className="px-4 py-5 md:px-6 md:py-6">
          <p className="font-display text-base font-semibold uppercase tracking-widest text-ink-mute">
            Woche {thema.nr} von 8
          </p>
          <div className="mt-2">
            <KategorieSchild>{thema.name}</KategorieSchild>
          </div>
          <AngebotsListe thema={thema} />
        </div>
      </div>
    </section>
  );
}

export default function Angebote() {
  const wochen = kalenderWochen();
  const navEintraege = [
    ...wochenThemen.map(({ id, name }) => ({ id, name })),
    { id: "kalender", name: "Kalender" },
  ];

  return (
    <>
      {/* Intro + aktuelle Woche */}
      <Container className="py-8 md:py-12">
        <SectionEyebrow>Wochenangebote · Jeden Montag neu</SectionEyebrow>
        <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-wide md:text-6xl">
          Jede Woche ein anderes Thema.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          Acht Themenwochen im festen Wechsel: Normalerweise montags beginnt die nächste,
          nach Woche 8 geht&apos;s wieder von vorn. Zum 1. Januar gibt es einen
          Sonderwechsel zur Burger-Woche. Die Angebote gelten im angegebenen Zeitraum, täglich{" "}
          {betrieb.oeffnungszeiten.taeglich} bei uns im Laden.
        </p>
        <div className="mt-8">
          <DieseWocheBox themen={wochenThemen} wochen={wochen} />
        </div>
      </Container>

      <KategorieNav eintraege={navEintraege} />

      <Container className="py-8">
        {/* Die 8 Themenwochen als Speisekarten-Blöcke */}
        <div className="grid items-start gap-6 md:grid-cols-2">
          {wochenThemen.map((thema) => (
            <ThemenBlock key={thema.id} thema={thema} />
          ))}
        </div>

        {/* Jahreskalender */}
        <section id="kalender" className="mt-12 scroll-mt-20 md:mt-16">
          <h2 className="font-display text-4xl font-bold uppercase tracking-wide">
            Kalender {KALENDER_JAHR}
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            So planst du deine Lieblingswoche: Die Nummer vorn ist das Thema,
            jede Zeile einen Angebotszeitraum. Tipp auf eine
            Zeile, dann springst du zum Angebot.
          </p>
          <WochenKalender themen={wochenThemen} wochen={wochen} />
        </section>
      </Container>
    </>
  );
}
