import { betrieb } from "@/lib/betrieb";

/**
 * Wochenangebote: 8 Themenwochen im festen Zyklus (1 → 2 → … → 8 → 1),
 * Wechsel jeden Montag, gültig Montag–Sonntag (Fakten von Dominik,
 * 12.07.2026). Einzelne Angebotsartikel/-preise gibt es hier bewusst
 * nicht – die Rabattdaten existieren noch nicht.
 *
 * Alle Datumsrechnung läuft zur Build-Zeit in UTC-Millisekunden:
 * UTC kennt keine Sommerzeit, eine Woche ist damit exakt 7 Tage.
 */

export type WochenThema = {
  /** Feste Position im 8er-Zyklus (1–8). */
  nr: number;
  /** Anker-Ziel: Kalenderzeile verlinkt auf die Themen-Karte. */
  id: string;
  name: string;
  /** Beispiel-Inhalte laut Dominik – keine erfundenen Gerichte ergänzen. */
  beispiele: string;
};

export const wochenThemen: readonly WochenThema[] = [
  {
    nr: 1,
    id: "burger-woche",
    name: "Burger Woche",
    beispiele: "Unsere Burger im Angebot – und z. B. der Riesen Hot Dog.",
  },
  {
    nr: 2,
    id: "tuerkische-woche",
    name: "Türkische Woche",
    beispiele: "Döner, Lahmacun, Dürüm und mehr.",
  },
  {
    nr: 3,
    id: "boxen-woche",
    name: "Boxen Woche",
    beispiele: "Unsere Boxen – in normal und XXL.",
  },
  {
    nr: 4,
    id: "schweine-woche",
    name: "Schweine Woche",
    beispiele: "Schnitzel und z. B. Schaschlik mit Pommes.",
  },
  {
    nr: 5,
    id: "fleischteller-woche",
    name: "Fleischteller Woche",
    beispiele: "Z. B. Balkanteller und Kombiteller.",
  },
  {
    nr: 6,
    id: "wurst-woche",
    name: "Wurst Woche",
    beispiele: "Wurstgerichte und Kombi-Teller.",
  },
  {
    nr: 7,
    id: "croque-woche",
    name: "Croque Woche",
    beispiele: "Croques und Kombi-Angebote.",
  },
  {
    nr: 8,
    id: "haehnchen-woche",
    name: "Hähnchen Woche",
    beispiele: "Nuggets und Hähnchen mit Beilagen.",
  },
] as const;

/**
 * [PLATZHALTER: Zyklus-Anker – die EINZIGE Stelle, die Dominik anpassen
 * muss. An diesem Montag (muss ein Montag sein!) läuft das Thema mit
 * ANKER_THEMA_NR. Stimmt der Anker, ergeben sich alle Wochen von selbst.]
 */
export const ANKER_MONTAG = "2026-07-13";
export const ANKER_THEMA_NR = 1;
/** Auf true setzen, sobald Dominik den Anker bestätigt hat. */
export const ANKER_BESTAETIGT = false;

/** Kalenderjahr der Jahresübersicht – für 2027 nur diese Zeile ändern. */
export const KALENDER_JAHR = 2026;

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
if (new Date(utcMs(ANKER_MONTAG)).getUTCDay() !== 1) {
  throw new Error(`ANKER_MONTAG ${ANKER_MONTAG} ist kein Montag.`);
}
if (wochenThemen.length !== 8) {
  throw new Error("Der Zyklus braucht genau 8 Themenwochen.");
}
if (ANKER_THEMA_NR < 1 || ANKER_THEMA_NR > 8) {
  throw new Error(`ANKER_THEMA_NR muss 1–8 sein, ist ${ANKER_THEMA_NR}.`);
}

/**
 * Thema für einen beliebigen Montag – auch vor dem Anker (das doppelte
 * Modulo fängt negative Wochendifferenzen ab) und über 2026 hinaus.
 */
export function themaFuerMontag(montagIso: string): WochenThema {
  const diffWochen = Math.round(
    (utcMs(montagIso) - utcMs(ANKER_MONTAG)) / WOCHE_MS,
  );
  const index = (((ANKER_THEMA_NR - 1 + diffWochen) % 8) + 8) % 8;
  return wochenThemen[index];
}

export type KalenderWoche = {
  /** ISO-Kalenderwoche, 2026 hat 53. */
  kw: number;
  montagIso: string;
  sonntagIso: string;
  /** "13.07. – 19.07." bzw. mit Jahr am Jahresrand ("29.12.2025 – 04.01."). */
  zeitraum: string;
  /** 1–12: Monat des Donnerstags der Woche (ISO-Regel) – für die Gruppierung. */
  monat: number;
  thema: WochenThema;
  hinweis?: string;
};

/** Alle ISO-Kalenderwochen des KALENDER_JAHRs mit zugeordnetem Thema. */
export function kalenderWochen(): KalenderWoche[] {
  const start = kw1Montag(KALENDER_JAHR);
  const anzahl = Math.round((kw1Montag(KALENDER_JAHR + 1) - start) / WOCHE_MS);

  const [gTag, gMonat] = betrieb.oeffnungszeiten.geschlossenAm
    .split(".")
    .map(Number);
  const geschlossenMs = Date.UTC(KALENDER_JAHR, gMonat - 1, gTag);

  return Array.from({ length: anzahl }, (_, i) => {
    const montagMs = start + i * WOCHE_MS;
    const sonntagMs = montagMs + 6 * TAG_MS;
    const donnerstagMs = montagMs + 3 * TAG_MS;
    const montagIso = isoAusUtc(montagMs);

    return {
      kw: i + 1,
      montagIso,
      sonntagIso: isoAusUtc(sonntagMs),
      zeitraum: `${formatKurz(montagMs)} – ${formatKurz(sonntagMs)}`,
      monat: new Date(donnerstagMs).getUTCMonth() + 1,
      thema: themaFuerMontag(montagIso),
      ...(montagMs <= geschlossenMs && geschlossenMs <= sonntagMs
        ? {
            hinweis: `Am ${betrieb.oeffnungszeiten.geschlossenAm} haben wir zu.`,
          }
        : {}),
    };
  });
}
