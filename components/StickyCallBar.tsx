import Link from "next/link";
import { TelefonIcon } from "@/components/icons";
import { betrieb } from "@/lib/betrieb";

/**
 * Mobile Sticky Call-Bar (PRD §6.1): unten fixiert, „Anrufen" + „Speisekarte".
 * Nur auf / und /speisekarte einbinden, nur mobil sichtbar.
 * Der Spacer hält den Seiteninhalt (v. a. Footer) frei von der Leiste.
 */
export function StickyCallBar() {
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
        <Link
          href="/speisekarte"
          className="flex min-h-14 items-center justify-center font-display text-lg font-semibold uppercase tracking-wide text-maier-rot"
        >
          Speisekarte
        </Link>
      </div>
    </>
  );
}
