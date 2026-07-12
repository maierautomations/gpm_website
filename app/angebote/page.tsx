import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { KaroKante } from "@/components/KaroKante";
import { Platzhalter } from "@/components/Platzhalter";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { DieseWocheBox, WochenKalender } from "@/components/WochenKalender";
import { betrieb } from "@/lib/betrieb";
import { seitenMeta } from "@/lib/seo";
import {
  ANKER_BESTAETIGT,
  KALENDER_JAHR,
  kalenderWochen,
  wochenThemen,
} from "@/lib/wochenangebote";

export const metadata: Metadata = seitenMeta({
  titel: "Wochenangebote – jeden Montag ein neues Thema | Grill-Partner Maier",
  beschreibung:
    "Acht Themenwochen im festen Wechsel: jeden Montag ein neues Wochenangebot bei Grill-Partner Maier in Kiel-Dietrichsdorf. Hier siehst du, welche Woche gerade läuft.",
  pfad: "/angebote",
});

/**
 * Angebote: „Diese Woche"-Box, die 8 Themenwochen und der
 * Wochenkalender. Daten + Zyklus-Logik in lib/wochenangebote.ts.
 */
export default function Angebote() {
  const wochen = kalenderWochen();

  return (
    <>
      {/* Intro + aktuelle Woche */}
      <section>
        <Container className="py-10 md:py-14">
          <SectionEyebrow>Angebote · Jeden Montag neu</SectionEyebrow>
          <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-wide md:text-6xl">
            Jede Woche ein anderes Thema.
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-ink-soft">
            <p>
              Acht Themenwochen im festen Wechsel: Jeden Montag ist die
              nächste dran, nach Woche 8 geht&apos;s wieder von vorn. Die
              Angebote gelten die ganze Woche – von Montag bis Sonntag,
              täglich {betrieb.oeffnungszeiten.taeglich} bei uns im Laden.
            </p>
            {!ANKER_BESTAETIGT && (
              <p className="text-base">
                <Platzhalter>
                  Zuordnung Thema ↔ Kalenderwoche noch nicht bestätigt –
                  Anker in lib/wochenangebote.ts prüfen
                </Platzhalter>
              </p>
            )}
          </div>
          <div className="mt-8">
            <DieseWocheBox wochen={wochen} />
          </div>
        </Container>
        <KaroKante />
      </section>

      {/* Die 8 Themenwochen */}
      <section className="bg-cream-deep/50">
        <Container className="py-12 md:py-16">
          <h2 className="font-display text-4xl font-bold uppercase tracking-wide">
            Die 8 Themenwochen
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            Immer im gleichen Takt: Woche 1 bis Woche 8, dann geht der
            Zyklus von vorn los.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {wochenThemen.map((thema) => (
              <article
                key={thema.id}
                id={thema.id}
                className="scroll-mt-6 border-2 border-cream-deep bg-white p-5"
              >
                <div className="flex items-baseline gap-3">
                  <span
                    aria-hidden="true"
                    className="font-display text-4xl font-bold text-maier-rot"
                  >
                    {thema.nr}
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide">
                    {thema.name}
                  </h3>
                </div>
                <p className="mt-2 text-ink-soft">{thema.beispiele}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Jahreskalender */}
      <section>
        <Container className="py-12 md:py-16">
          <h2 className="font-display text-4xl font-bold uppercase tracking-wide">
            Kalender {KALENDER_JAHR}
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            So planst du deine Lieblingswoche: Die Nummer vorn ist das
            Thema, jede Zeile eine Woche von Montag bis Sonntag. Tipp auf
            eine Zeile, dann springst du zum Thema.
          </p>
          <WochenKalender wochen={wochen} />
        </Container>
      </section>
    </>
  );
}
