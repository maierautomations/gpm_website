"use client";

import Link from "next/link";
import { useState } from "react";
import { MenueIcon, SchliessenIcon, TelefonIcon } from "@/components/icons";
import { betrieb } from "@/lib/betrieb";

/**
 * Header nach PRD §6.8: Logo, Nav, rechts roter Telefon-Button.
 * Mobil: Menü-Toggle + Telefon-Icon.
 *
 * [PLATZHALTER: Logo-Datei fehlt in assets/ – bis dahin Text-Logo
 * im Display-Font. Bei Logo-Lieferung ersetzen + maier-rot abgleichen.]
 */

const navPunkte = [
  { href: "/speisekarte", label: "Speisekarte" },
  { href: "/angebote", label: "Angebote" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/events", label: "Events" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export function Header() {
  const [menueOffen, setMenueOffen] = useState(false);

  return (
    <header className="border-b border-cream-deep bg-cream">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        {/* Text-Logo (Platzhalter, s. o.) */}
        <Link
          href="/"
          className="shrink-0"
          onClick={() => setMenueOffen(false)}
        >
          <span className="block font-display text-2xl font-bold uppercase leading-none tracking-wide text-maier-rot">
            Grill-Partner Maier
          </span>
          <span className="block text-xs font-medium tracking-wide text-ink-mute">
            Imbiss in Kiel-Dietrichsdorf · seit {betrieb.gegruendet}
          </span>
        </Link>

        {/* Desktop-Nav */}
        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {navPunkte.map((punkt) => (
              <li key={punkt.href}>
                <Link
                  href={punkt.href}
                  className="font-display text-lg font-semibold uppercase tracking-wide text-ink hover:text-maier-rot"
                >
                  {punkt.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Telefon: Desktop mit Nummer, mobil nur Icon (Touch ≥ 44 px) */}
          <a
            href={betrieb.telefon.link}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 bg-maier-rot px-3 font-display text-lg font-semibold tracking-wide text-cream transition-colors hover:bg-maier-rot-dunkel md:px-5"
          >
            <TelefonIcon className="h-5 w-5" />
            <span className="hidden md:inline">{betrieb.telefon.anzeige}</span>
            <span className="sr-only md:hidden">
              Anrufen: {betrieb.telefon.anzeige}
            </span>
          </a>

          {/* Mobil: Menü-Button */}
          <button
            type="button"
            onClick={() => setMenueOffen(!menueOffen)}
            aria-expanded={menueOffen}
            aria-controls="mobil-menue"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-ink hover:text-maier-rot md:hidden"
          >
            {menueOffen ? (
              <SchliessenIcon className="h-6 w-6" />
            ) : (
              <MenueIcon className="h-6 w-6" />
            )}
            <span className="sr-only">
              {menueOffen ? "Menü schließen" : "Menü öffnen"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobil-Menü */}
      {menueOffen && (
        <nav
          id="mobil-menue"
          aria-label="Hauptnavigation mobil"
          className="border-t border-cream-deep md:hidden"
        >
          <ul>
            {navPunkte.map((punkt) => (
              <li key={punkt.href}>
                <Link
                  href={punkt.href}
                  onClick={() => setMenueOffen(false)}
                  className="block border-b border-cream-deep px-4 py-3.5 font-display text-xl font-semibold uppercase tracking-wide text-ink hover:bg-cream-deep hover:text-maier-rot"
                >
                  {punkt.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
