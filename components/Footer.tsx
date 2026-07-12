import Link from "next/link";
import { FacebookIcon, InstagramIcon } from "@/components/icons";
import { KaroKante } from "@/components/KaroKante";
import { adresseZeile, betrieb } from "@/lib/betrieb";

/**
 * Footer nach PRD §6.8: Karo-Kante oben, rote Fläche (eine der wenigen
 * erlaubten Rot-Flächen, PRD §5.2), Spalten mit NAP/Kontakt/Links/Socials.
 * NAP überall identisch formatiert (PRD §9.3).
 */
export function Footer() {
  return (
    <footer className="mt-16">
      <KaroKante />
      <div className="bg-maier-rot text-cream">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-wide">
              {betrieb.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed">
              {adresseZeile()}
              <br />
              {betrieb.oeffnungszeiten.kurzform}
              <br />
              Warme Küche {betrieb.oeffnungszeiten.warmeKueche}
              <br />
              {betrieb.oeffnungszeiten.tageProJahr} Tage im Jahr
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-wide">
              Kontakt
            </h2>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <a
                  href={betrieb.telefon.link}
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  {betrieb.telefon.anzeige}
                </a>
              </li>
              <li>
                <a
                  href={betrieb.mobil.link}
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  Mobil: {betrieb.mobil.anzeige}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${betrieb.email}`}
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  {betrieb.email}
                </a>
              </li>
              <li>
                <a
                  href={betrieb.routeUrl}
                  rel="noopener"
                  target="_blank"
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  Route in Google Maps öffnen
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-wide">
              Seiten
            </h2>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <Link
                  href="/speisekarte"
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  Speisekarte
                </Link>
              </li>
              <li>
                <Link
                  href="/angebote"
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  Angebote
                </Link>
              </li>
              <li>
                <Link
                  href="/ueber-uns"
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  Über uns
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt"
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-wide">
              Folg uns
            </h2>
            <ul className="mt-2 flex gap-3">
              <li>
                <a
                  href={betrieb.socials.facebook}
                  rel="noopener"
                  target="_blank"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center hover:opacity-80"
                >
                  <FacebookIcon className="h-6 w-6" />
                  <span className="sr-only">Facebook</span>
                </a>
              </li>
              <li>
                <a
                  href={betrieb.socials.instagram}
                  rel="noopener"
                  target="_blank"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center hover:opacity-80"
                >
                  <InstagramIcon className="h-6 w-6" />
                  <span className="sr-only">Instagram</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/25">
          <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-4 text-sm sm:flex-row sm:items-center sm:justify-between md:px-6">
            <p>
              © 2026 {betrieb.name} · „{betrieb.slogan}“
            </p>
            <ul className="flex gap-4">
              <li>
                <Link
                  href="/impressum"
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  Datenschutz
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
