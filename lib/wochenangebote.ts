import wochenangeboteJson from "@/content/wochenangebote.json";
import { betrieb } from "@/lib/betrieb";

/**
 * Typen + Loader für content/wochenangebote.json – die EINZIGE Quelle
 * für Themenwochen, Angebote und Angebotspreise (Plakat-Scans in
 * assets/originale/wochenangebote/). Nichts hardcoden, nichts runden.
 *
 * 8 Themenwochen im festen Zyklus (1 → 2 → … → 8 → 1), normalerweise
 * Montag–Sonntag. Die Jahresplaner 2026 und 2027 bestätigen den Wechsel
 * auf Burger am 01.01.2027 und auf Fleischteller am 04.01.2027.
 *
 * Alle Datumsrechnung läuft zur Build-Zeit in UTC-Millisekunden:
 * UTC kennt keine Sommerzeit, eine Woche ist damit exakt 7 Tage.
 */

export type Angebot = {
  name: string;
  beschreibung?: string;
  /** Angebotspreis vom Plakat – exakt, nie runden. */
  preis: number;
  vegetarisch?: boolean;
  scharf?: boolean;
};

export type WahlGruppe = {
  titel: string;
  optionen: string[];
};

export type WochenThema = {
  /** Feste Position im 8er-Zyklus (1–8) laut Jahresplaner. */
  nr: number;
  /** Anker-Ziel: Kalenderzeile verlinkt auf den Themen-Block. */
  id: string;
  name: string;
  /** Ein-Zeiler für Karten und die „Diese Woche“-Box. */
  kurz: string;
  /** Gilt-für-alles-Zeile vom Plakat (z. B. „Alle Menüs mit Pommes …“). */
  hinweis?: string;
  /** Gratis-Beigabe der Woche („Zu jedem Menü gibt's …“). */
  bonus?: string;
  angebote: Angebot[];
  wahl?: WahlGruppe[];
};

export const wochenThemen: WochenThema[] = wochenangeboteJson.themen;

/**
 * Zyklus-Anker, verifiziert gegen den Jahresplaner 2026: KW 1
 * (Montag 29.12.2025) ist Burger Woche (Nr. 1). Stichproben: KW 28
 * Schweine, KW 29 Türkisch, KW 41 Burger, KW 53 Türkisch – alle passen.
 */
export const ANKER_MONTAG = "2025-12-29";
export const ANKER_THEMA_NR = 1;

/** Jahreswechsel laut gedrucktem Planer 2027, bestätigt am 28.12.2026. */
export const KALENDER_JAHR = 2027;
const NEUJAHR_ISO = "2027-01-01";
const ANKER_2027_MONTAG = "2027-01-04";
const ANKER_2027_THEMA_NR = 2;

const TAG_MS = 86_400_000;
const WOCHE_MS = 7 * TAG_MS;

/** "2026-07-13" → UTC-Millisekunden (String-Splitting, kein Date-Parsing). */
function utcMs(iso: string): number {
  const [jahr, monat, tag] = iso.split("-").map(Number);
  return Date.UTC(jahr, monat - 1, tag);
}

function isoAusUtc(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/** "13.07." – mit Jahr, wenn es vom Kalenderjahr abweicht ("29.12.2025"). */
function formatKurz(ms: number): string {
  const d = new Date(ms);
  const tag = String(d.getUTCDate()).padStart(2, "0");
  const monat = String(d.getUTCMonth() + 1).padStart(2, "0");
  const jahr = d.getUTCFullYear();
  return jahr === KALENDER_JAHR
    ? `${tag}.${monat}.`
    : `${tag}.${monat}.${jahr}`;
}

/** ISO 8601: KW 1 ist die Woche, die den 4. Januar enthält → deren Montag. */
function kw1Montag(jahr: number): number {
  const jan4 = Date.UTC(jahr, 0, 4);
  const wochentag = new Date(jan4).getUTCDay() || 7; // So=0 → 7
  return jan4 - (wochentag - 1) * TAG_MS;
}

// Fehlkonfiguration soll den Build stoppen, nicht leise falsch rechnen.
for (const anker of [ANKER_MONTAG, ANKER_2027_MONTAG]) {
  if (new Date(utcMs(anker)).getUTCDay() !== 1) {
    throw new Error(`Zyklus-Anker ${anker} ist kein Montag.`);
  }
}
if (wochenThemen.length !== 8) {
  throw new Error("Der Zyklus braucht genau 8 Themenwochen.");
}
if (wochenThemen.some((t, i) => t.nr !== i + 1)) {
  throw new Error("wochenangebote.json: Themen müssen nach nr 1–8 sortiert sein.");
}

/** Kalendertag in Kiel, unabhängig von der Zeitzone des Besuchers. */
export function kielTagIso(zeit: Date = new Date()): string {
  const teile = new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(zeit);
  const wert = (typ: Intl.DateTimeFormatPartTypes) =>
    teile.find((teil) => teil.type === typ)?.value;
  return `${wert("year")}-${wert("month")}-${wert("day")}`;
}

/** Thema für jeden Tag; Sonderwechsel am 01.01.2027 vor dem neuen Zyklus. */
export function themaFuerDatum(tagIso: string): WochenThema {
  if (tagIso >= NEUJAHR_ISO && tagIso < ANKER_2027_MONTAG) {
    return wochenThemen[0];
  }
  const neu = tagIso >= ANKER_2027_MONTAG;
  const anker = neu ? ANKER_2027_MONTAG : ANKER_MONTAG;
  const themaNr = neu ? ANKER_2027_THEMA_NR : ANKER_THEMA_NR;
  const diffWochen = Math.floor((utcMs(tagIso) - utcMs(anker)) / WOCHE_MS);
  const index = (((themaNr - 1 + diffWochen) % 8) + 8) % 8;
  return wochenThemen[index];
}

export function themaFuerMontag(montagIso: string): WochenThema {
  return themaFuerDatum(montagIso);
}

export type KalenderWoche = {
  /** ISO-Kalenderwoche; die zwei Jahreswechsel-Zeilen teilen sich KW 53. */
  kw: number;
  /** Angebotsbeginn und -ende; am Jahreswechsel auch Freitag bzw. Donnerstag. */
  montagIso: string;
  sonntagIso: string;
  /** "13.07. – 19.07." bzw. mit Jahr am Jahresrand ("29.12.2025 – 04.01."). */
  zeitraum: string;
  /** 1–12: Monat des Angebotsbeginns; Jahreswechsel gruppiert im Januar. */
  monat: number;
  /** Referenz auf wochenThemen (schlank halten: 53 Wochen × volle Angebote wären Ballast). */
  themaNr: number;
  hinweis?: string;
};

/** Bestätigte Angebotszeiträume 2027 plus die Übergangstage aus 2026. */
export function kalenderWochen(): KalenderWoche[] {
  const start = kw1Montag(KALENDER_JAHR);
  const anzahl = Math.round((kw1Montag(KALENDER_JAHR + 1) - start) / WOCHE_MS);
  const jahresende = Date.UTC(KALENDER_JAHR, 11, 31);

  const [gTag, gMonat] = betrieb.oeffnungszeiten.geschlossenAm
    .split(".")
    .map(Number);
  const geschlossenMs = Date.UTC(KALENDER_JAHR, gMonat - 1, gTag);

  function zeile(kw: number, beginn: number, ende: number, monat?: number): KalenderWoche {
    const beginnIso = isoAusUtc(beginn);
    return {
      kw,
      montagIso: beginnIso,
      sonntagIso: isoAusUtc(ende),
      zeitraum: `${formatKurz(beginn)} – ${formatKurz(ende)}`,
      monat: monat ?? new Date(beginn).getUTCMonth() + 1,
      themaNr: themaFuerDatum(beginnIso).nr,
      ...(beginn <= geschlossenMs && geschlossenMs <= ende
        ? { hinweis: `Am ${betrieb.oeffnungszeiten.geschlossenAm} haben wir zu.` }
        : {}),
    };
  }

  return [
    // Übergang sichtbar lassen, wenn der neue Kalender noch im Dezember online geht.
    zeile(53, utcMs("2026-12-28"), utcMs("2026-12-31"), 1),
    zeile(53, utcMs("2027-01-01"), utcMs("2027-01-03"), 1),
    ...Array.from({ length: anzahl }, (_, i) => {
      const beginn = start + i * WOCHE_MS;
      return zeile(i + 1, beginn, Math.min(beginn + 6 * TAG_MS, jahresende));
    }),
  ];
}
