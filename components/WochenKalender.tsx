"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AngebotsListe } from "@/components/AngebotsListe";
import { TelefonIcon } from "@/components/icons";
import { betrieb } from "@/lib/betrieb";
import {
  KALENDER_JAHR,
  themaFuerMontag,
  type KalenderWoche,
  type WochenThema,
} from "@/lib/wochenangebote";

/**
 * Client-Teil der Angebote-Seite: markiert die aktuelle Woche.
 * Der Kalender selbst ist statisch vorgerendert (output: 'export') –
 * ohne JS fehlt nur die Hervorhebung, nie der Inhalt.
 */

const MONATE = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
] as const;

const AKTUELLE_WOCHE_ID = "aktuelle-woche";

function padZwei(n: number): string {
  return String(n).padStart(2, "0");
}

// Lokale Getter statt toISOString(): UTC würde zwischen 23 und 0 Uhr
// deutscher Zeit auf den falschen Tag kippen.
function lokalIso(d: Date): string {
  return `${d.getFullYear()}-${padZwei(d.getMonth() + 1)}-${padZwei(d.getDate())}`;
}

/**
 * "Heute" gibt es erst nach dem Mounten (useEffect) – Server-HTML und
 * erster Client-Render bleiben identisch, kein Hydration-Mismatch.
 */
function useHeute(): { tagIso: string; montagIso: string } | null {
  const [heute, setHeute] = useState<{
    tagIso: string;
    montagIso: string;
  } | null>(null);

  useEffect(() => {
    const jetzt = new Date();
    const montag = new Date(jetzt);
    montag.setDate(jetzt.getDate() - ((jetzt.getDay() || 7) - 1));
    setHeute({ tagIso: lokalIso(jetzt), montagIso: lokalIso(montag) });
  }, []);

  return heute;
}

// ISO-Strings sind lexikografisch sortierbar – kein Datums-Parsing nötig.
function findeAktuelleWoche(
  wochen: KalenderWoche[],
  tagIso: string,
): KalenderWoche | undefined {
  return wochen.find((w) => w.montagIso <= tagIso && tagIso <= w.sonntagIso);
}

function TelefonButton() {
  return (
    <a
      href={betrieb.telefon.link}
      className="inline-flex min-h-11 items-center justify-center gap-2 bg-maier-rot px-5 py-2.5 font-display text-lg font-semibold uppercase tracking-wide text-cream transition-colors hover:bg-maier-rot-dunkel"
    >
      <TelefonIcon className="h-5 w-5" />
      {betrieb.telefon.anzeige}
    </a>
  );
}

/** „Diese Woche“-Box: laufendes Thema mit allen Angeboten und Preisen. */
export function DieseWocheBox({
  themen,
  wochen,
}: {
  themen: WochenThema[];
  wochen: KalenderWoche[];
}) {
  const heute = useHeute();
  const aktuelleWoche = heute
    ? findeAktuelleWoche(wochen, heute.tagIso)
    : undefined;
  const thema = aktuelleWoche
    ? themen[aktuelleWoche.themaNr - 1]
    : undefined;
  // heute liegt außerhalb des Kalenderjahres (z. B. 2027): Zyklus läuft
  // rechnerisch weiter, aber ohne Preise – die gelten nur für 2026 sicher.
  const ausserhalb = heute !== null && !aktuelleWoche;

  return (
    <div className="min-h-64 border-2 border-maier-rot bg-white p-5 md:p-6">
      <p className="font-display text-base font-semibold uppercase tracking-widest text-maier-rot">
        Diese Woche
        {aktuelleWoche ? ` · KW ${aktuelleWoche.kw} · ${aktuelleWoche.zeitraum}` : ""}
      </p>

      {aktuelleWoche && thema ? (
        <>
          <p className="mt-1 font-display text-4xl font-bold uppercase tracking-wide md:text-5xl">
            {thema.name}
          </p>
          <p className="mt-1 text-sm text-ink-mute">
            Gilt Montag bis Sonntag, täglich{" "}
            {betrieb.oeffnungszeiten.taeglich}.
            {aktuelleWoche.hinweis ? ` ${aktuelleWoche.hinweis}` : ""}
          </p>
          <AngebotsListe thema={thema} />
          <div className="mt-5 flex flex-wrap gap-3">
            <TelefonButton />
            <a
              href={`#${AKTUELLE_WOCHE_ID}`}
              className="inline-flex min-h-11 items-center justify-center border-2 border-maier-rot px-5 py-2.5 font-display text-lg font-semibold uppercase tracking-wide text-maier-rot transition-colors hover:bg-maier-rot-hell"
            >
              Zum Kalender
            </a>
          </div>
        </>
      ) : ausserhalb && heute ? (
        <>
          <p className="mt-1 font-display text-4xl font-bold uppercase tracking-wide md:text-5xl">
            {themaFuerMontag(heute.montagIso).name}
          </p>
          <p className="mt-2 max-w-2xl text-lg text-ink-soft">
            {themaFuerMontag(heute.montagIso).kurz}
          </p>
          <p className="mt-1 text-sm text-ink-mute">
            Du schaust auf den Kalender {KALENDER_JAHR} – ruf im Zweifel kurz
            durch, dann weißt du&apos;s sicher.
          </p>
          <div className="mt-5">
            <TelefonButton />
          </div>
        </>
      ) : (
        // Vor dem Mounten (und ohne JS): neutraler Text statt falscher Woche.
        <p className="mt-2 max-w-2xl text-lg text-ink-soft">
          Jeden Montag wechselt das Thema. Welche Woche gerade dran ist,
          siehst du unten im Kalender – oder ruf kurz an:{" "}
          <a
            href={betrieb.telefon.link}
            className="font-semibold text-maier-rot underline-offset-2 hover:underline"
          >
            {betrieb.telefon.anzeige}
          </a>
          .
        </p>
      )}
    </div>
  );
}

/** Jahresübersicht: Wochenzeilen, nach Monaten gruppiert. */
export function WochenKalender({
  themen,
  wochen,
}: {
  themen: WochenThema[];
  wochen: KalenderWoche[];
}) {
  const heute = useHeute();
  const aktuelleWoche = heute
    ? findeAktuelleWoche(wochen, heute.tagIso)
    : undefined;

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {MONATE.map((monatsName, i) => {
        const monatsWochen = wochen.filter((w) => w.monat === i + 1);
        return (
          <section
            key={monatsName}
            aria-label={`${monatsName} ${KALENDER_JAHR}`}
          >
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide">
              {monatsName}
            </h3>
            <ul className="mt-2 divide-y divide-cream-deep border-2 border-cream-deep bg-white">
              {monatsWochen.map((woche) => {
                const thema = themen[woche.themaNr - 1];
                const istAktuell = aktuelleWoche?.kw === woche.kw;
                return (
                  <li
                    key={woche.kw}
                    id={istAktuell ? AKTUELLE_WOCHE_ID : undefined}
                    aria-current={istAktuell ? "date" : undefined}
                    className={istAktuell ? "bg-maier-rot-hell" : undefined}
                  >
                    <Link
                      href={`#${thema.id}`}
                      className="grid grid-cols-[auto_1fr_auto] items-center gap-3 px-3 py-2.5 hover:bg-cream/70"
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 font-display text-base font-bold ${
                          istAktuell
                            ? "border-maier-rot bg-maier-rot text-cream"
                            : "border-ink text-ink"
                        }`}
                      >
                        {thema.nr}
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-semibold">{thema.name}</span>
                          {istAktuell && (
                            <span className="font-display text-sm font-semibold uppercase tracking-wide text-maier-rot">
                              Diese Woche
                            </span>
                          )}
                        </span>
                        <span className="block text-sm text-ink-mute">
                          {woche.zeitraum}
                        </span>
                        {woche.hinweis && (
                          <span className="block text-sm text-ink-soft">
                            {woche.hinweis}
                          </span>
                        )}
                      </span>
                      <span className="text-xs text-ink-mute">
                        KW {woche.kw}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
