import Link from "next/link";
import { RouteIcon, TelefonIcon } from "@/components/icons";
import { betrieb } from "@/lib/betrieb";

/**
 * Mobile Sticky Call-Bar (PRD §6.1): unten fixiert, „Anrufen" + Zweit-Button.
 * Nur auf / und /speisekarte einbinden, nur mobil sichtbar.
 * Auf /speisekarte zeigt der Zweit-Button die Route statt der Seite selbst.
 * Der Spacer hält den Seiteninhalt (v. a. Footer) frei von der Leiste.
 */
export function StickyCallBar({
  zweitAktion = "speisekarte",
}: {
  zweitAktion?: "speisekarte" | "route";
}) {
  const zweitKlasse =
    "flex min-h-14 items-center justify-center gap-2 font-display text-lg font-semibold uppercase tracking-wide text-maier-rot";
  return (
    <>
      <div aria-hidden="true" className="h-14 md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t-2 border-cream-deep bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
        <a
          href={betrieb.telefon.link}
          className="flex min-h-14 items-center justify-center gap-2 bg-maier-rot font-display text-lg font-semibold uppercase tracking-wide text-cream"
        >
          <TelefonIcon className="h-5 w-5" />
          Anrufen
        </a>
        {zweitAktion === "speisekarte" ? (
          <Link href="/speisekarte" className={zweitKlasse}>
            Speisekarte
          </Link>
        ) : (
          <a
            href={betrieb.routeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={zweitKlasse}
          >
            <RouteIcon className="h-5 w-5" />
            Route öffnen
          </a>
        )}
      </div>
    </>
  );
}
