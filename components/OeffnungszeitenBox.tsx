import { Button } from "@/components/Button";
import { PinIcon, RouteIcon, UhrIcon } from "@/components/icons";
import { adresseZeile, betrieb } from "@/lib/betrieb";

/**
 * Kompakte Öffnungszeiten-Box (PRD §6.1, Abschnitt 2):
 * Zeiten + Adresse + „Route öffnen" (externer Google-Maps-Link, PRD §10).
 */
export function OeffnungszeitenBox() {
  const { oeffnungszeiten } = betrieb;
  return (
    <div className="flex flex-col gap-4 border-2 border-cream-deep bg-white p-5 md:flex-row md:items-center md:justify-between">
      <div className="space-y-2">
        <p className="flex items-start gap-2 font-medium">
          <UhrIcon className="mt-1 h-4 w-4 shrink-0 text-maier-rot" />
          <span>
            Täglich {oeffnungszeiten.taeglich} · Warme Küche{" "}
            {oeffnungszeiten.warmeKueche} · {oeffnungszeiten.tageProJahr} Tage
            im Jahr (nur am {oeffnungszeiten.geschlossenAm} zu)
          </span>
        </p>
        <p className="flex items-start gap-2 text-ink-soft">
          <PinIcon className="mt-1 h-4 w-4 shrink-0 text-maier-rot" />
          <span>{adresseZeile()}</span>
        </p>
      </div>
      <Button href={betrieb.routeUrl} variante="sekundaer" extern>
        <RouteIcon className="h-5 w-5" />
        Route öffnen
      </Button>
    </div>
  );
}
