/**
 * Typen + Loader für content/speisekarte.json – die EINZIGE Quelle für
 * Gerichte und Preise (PRD §7). Nichts hardcoden, nichts runden.
 *
 * Die Typen folgen dem tatsächlichen JSON (nicht dem informellen
 * PRD-Schema): `dips` hat `extraSamurayScharfPreis` und `proPortion`.
 */
import speisekarteJson from "@/content/speisekarte.json";

export type Variante = {
  name: string;
  preis: number;
  vegetarisch?: boolean;
  hinweis?: string;
};

export type Gericht = {
  name: string;
  beschreibung?: string;
  /** Fixpreis – ODER `varianten`, nie beides. */
  preis?: number;
  varianten?: Variante[];
  vegetarisch?: boolean;
  scharf?: boolean;
  /** Steuert Tipp-Badge + Bestseller auf der Startseite. */
  tipp?: boolean;
  /** Auf dem Scan schwer lesbar – vor Livegang verifizieren (PRD §7). */
  pruefen?: boolean;
};

export type Kategorie = {
  id: string;
  name: string;
  beschreibung?: string;
  hinweis?: string;
  items: Gericht[];
};

export type DipPortion = {
  name: string;
  preis: number;
};

export type Dips = {
  sorten: string[];
  zusatzDipPreis: number;
  extraSamurayScharfPreis: number;
  proPortion: DipPortion[];
};

export type SpeisekarteMeta = {
  gueltigAb: string;
  quelle: string;
  pruefHinweis: string;
  allergenHinweis: string;
  mitnahmeHinweis: string;
  preisHinweis: string;
};

export type Speisekarte = {
  meta: SpeisekarteMeta;
  dips: Dips;
  kategorien: Kategorie[];
};

export const speisekarte: Speisekarte = speisekarteJson;

// Preisformat lebt in lib/format.ts (Client-Bundles ohne JSON-Ballast) –
// hier re-exportiert, damit bestehende Importe weiter funktionieren.
export { formatPreis } from "@/lib/format";

/** "Gültig ab 23.03.2026" – aus dem ISO-Datum in meta.gueltigAb. */
export function formatGueltigAb(isoDatum: string): string {
  const [jahr, monat, tag] = isoDatum.split("-");
  return `${tag}.${monat}.${jahr}`;
}

/** Niedrigster Preis eines Gerichts – für "ab X,XX €" bei Varianten. */
export function minPreis(gericht: Gericht): number {
  if (gericht.varianten && gericht.varianten.length > 0) {
    return Math.min(...gericht.varianten.map((v) => v.preis));
  }
  return gericht.preis ?? 0;
}

/** true, wenn das Gericht Varianten hat → Preis als "ab …" anzeigen. */
export function hatVarianten(gericht: Gericht): boolean {
  return (gericht.varianten?.length ?? 0) > 0;
}

/** Bestseller für die Startseite: alle Gerichte mit `tipp: true` (PRD §6.1). */
export function getBestseller(): Gericht[] {
  return speisekarte.kategorien.flatMap((k) =>
    k.items.filter((item) => item.tipp === true),
  );
}
