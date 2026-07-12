import { TippBadge } from "@/components/Badges";
import {
  formatPreis,
  hatVarianten,
  minPreis,
  type Gericht,
} from "@/lib/speisekarte";

/**
 * Bestseller-Karte für die Startseite (PRD §6.1, Abschnitt 3):
 * Name, 1-Zeilen-Beschreibung, Preis („ab …" bei Varianten), Tipp-Badge.
 * Daten kommen ausschließlich aus content/speisekarte.json.
 */
export function BestsellerKarte({ gericht }: { gericht: Gericht }) {
  return (
    <div className="flex flex-col gap-2 border-2 border-cream-deep bg-white p-5">
      <div>
        <TippBadge />
      </div>
      <h3 className="font-display text-2xl font-bold uppercase leading-tight tracking-wide">
        {gericht.name}
      </h3>
      {gericht.beschreibung && (
        <p className="text-ink-soft">{gericht.beschreibung}</p>
      )}
      <p className="mt-auto pt-1 font-display text-xl font-semibold tabular-nums text-maier-rot">
        {hatVarianten(gericht)
          ? `ab ${formatPreis(minPreis(gericht))}`
          : formatPreis(minPreis(gericht))}
      </p>
      {/* Ungeprüfte Positionen im Dev-Modus sichtbar markieren (PRD §7) */}
      {gericht.pruefen && process.env.NODE_ENV === "development" && (
        <p className="inline-block self-start bg-maier-rot-hell px-2 py-0.5 text-xs font-semibold text-maier-rot-dunkel">
          ⚠ Gegen Scan prüfen (pruefen: true)
        </p>
      )}
    </div>
  );
}
