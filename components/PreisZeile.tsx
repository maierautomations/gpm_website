import { ScharfBadge, TippBadge, VegBadge } from "@/components/Badges";
import { formatPreis, type Gericht, type Variante } from "@/lib/speisekarte";

/**
 * Eine Zeile der Speisekarte: Name, Punktlinie (dotted leader), Preis –
 * wie auf klassischen Imbiss-Karten (PRD §5.3). Ziffern tabellarisch.
 * Varianten werden eingerückt darunter gerendert.
 */

function Zeile({
  name,
  preis,
  eingerueckt = false,
  badges,
}: {
  name: string;
  preis: number;
  eingerueckt?: boolean;
  badges?: React.ReactNode;
}) {
  return (
    <div
      className={`flex items-baseline gap-2 ${eingerueckt ? "pl-5 text-ink-soft" : ""}`}
    >
      <span className={eingerueckt ? "" : "font-medium"}>
        {name}
        {badges}
      </span>
      <span
        aria-hidden="true"
        className="mb-1 min-w-6 flex-1 border-b-2 border-dotted border-ink-mute/60"
      />
      <span className="font-medium tabular-nums whitespace-nowrap">
        {formatPreis(preis)}
      </span>
    </div>
  );
}

function GerichtBadges({
  gericht,
}: {
  gericht: Pick<Gericht, "tipp" | "vegetarisch" | "scharf">;
}) {
  if (!gericht.tipp && !gericht.vegetarisch && !gericht.scharf) return null;
  return (
    <span className="ml-2 inline-flex items-center gap-1.5 align-text-bottom">
      {gericht.tipp && <TippBadge />}
      {gericht.vegetarisch && <VegBadge />}
      {gericht.scharf && <ScharfBadge />}
    </span>
  );
}

function VarianteBadges({ variante }: { variante: Variante }) {
  if (!variante.vegetarisch) return null;
  return (
    <span className="ml-2 inline-flex align-text-bottom">
      <VegBadge />
    </span>
  );
}

export function PreisZeile({ gericht }: { gericht: Gericht }) {
  const hatVarianten = (gericht.varianten?.length ?? 0) > 0;
  return (
    <div className="py-2">
      {hatVarianten ? (
        <>
          <p className="font-medium">
            {gericht.name}
            <GerichtBadges gericht={gericht} />
          </p>
          {gericht.beschreibung && (
            <p className="text-sm text-ink-mute">{gericht.beschreibung}</p>
          )}
          <div className="mt-1 space-y-1">
            {gericht.varianten?.map((variante) => (
              <Zeile
                key={variante.name}
                name={
                  variante.hinweis
                    ? `${variante.name} (${variante.hinweis})`
                    : variante.name
                }
                preis={variante.preis}
                eingerueckt
                badges={<VarianteBadges variante={variante} />}
              />
            ))}
          </div>
        </>
      ) : (
        <>
          <Zeile
            name={gericht.name}
            // Ein Gericht hat entweder preis oder varianten (lib/speisekarte.ts);
            // ?? 0 nur für den Typ-Check.
            preis={gericht.preis ?? 0}
            badges={<GerichtBadges gericht={gericht} />}
          />
          {gericht.beschreibung && (
            <p className="text-sm text-ink-mute">{gericht.beschreibung}</p>
          )}
        </>
      )}
      {/* Ungeprüfte Positionen im Dev-Modus sichtbar markieren (PRD §7) */}
      {gericht.pruefen && process.env.NODE_ENV === "development" && (
        <p className="mt-1 inline-block bg-maier-rot-hell px-2 py-0.5 text-xs font-semibold text-maier-rot-dunkel">
          ⚠ Gegen Scan prüfen (pruefen: true)
        </p>
      )}
    </div>
  );
}
