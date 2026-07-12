import { ScharfBadge, VegBadge } from "@/components/Badges";
import { DaumenIcon } from "@/components/icons";
import { formatPreis } from "@/lib/format";
import type { WochenThema } from "@/lib/wochenangebote";

/**
 * Angebotsliste einer Themenwoche: Plakat-Hinweis, Preiszeilen mit
 * Punktlinie (gleiche Optik wie die Speisekarte), Wahl-Optionen und
 * die Gratis-Beigabe als Senf-Kasten. Wird vom Themen-Block auf
 * /angebote UND von der „Diese Woche“-Box genutzt.
 */
export function AngebotsListe({ thema }: { thema: WochenThema }) {
  return (
    <div>
      {thema.hinweis && (
        <p className="mt-3 max-w-2xl text-sm text-ink-soft">{thema.hinweis}</p>
      )}

      <div className="mt-2">
        {thema.angebote.map((angebot) => (
          <div key={angebot.name} className="py-2">
            <div className="flex items-baseline gap-2">
              <span className="font-medium">
                {angebot.name}
                {(angebot.vegetarisch || angebot.scharf) && (
                  <span className="ml-2 inline-flex items-center gap-1.5 align-text-bottom">
                    {angebot.vegetarisch && <VegBadge />}
                    {angebot.scharf && <ScharfBadge />}
                  </span>
                )}
              </span>
              <span
                aria-hidden="true"
                className="mb-1 min-w-6 flex-1 border-b-2 border-dotted border-ink-mute/60"
              />
              <span className="font-medium tabular-nums whitespace-nowrap">
                {formatPreis(angebot.preis)}
              </span>
            </div>
            {angebot.beschreibung && (
              <p className="text-sm text-ink-mute">{angebot.beschreibung}</p>
            )}
          </div>
        ))}
      </div>

      {thema.wahl?.map((gruppe) => (
        <p key={gruppe.titel} className="mt-2 text-sm text-ink-soft">
          <span className="font-semibold text-ink">{gruppe.titel}:</span>{" "}
          {gruppe.optionen.join(" · ")}
        </p>
      ))}

      {thema.bonus && (
        <div className="mt-4 flex items-start gap-2.5 border-l-4 border-senf bg-senf/15 px-3 py-2.5">
          <DaumenIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <p className="text-sm">
            <span className="font-display text-base font-semibold uppercase tracking-wide">
              Gratis dazu:
            </span>{" "}
            {thema.bonus}
          </p>
        </div>
      )}
    </div>
  );
}
