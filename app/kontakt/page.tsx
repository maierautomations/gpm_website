import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { KaroKante } from "@/components/KaroKante";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import {
  MailIcon,
  PinIcon,
  RouteIcon,
  TelefonIcon,
} from "@/components/icons";
import { betrieb } from "@/lib/betrieb";
import { seitenMeta } from "@/lib/seo";

// Title/Description aus PRD §9.1.
export const metadata: Metadata = seitenMeta({
  titel: "Kontakt & Anfahrt – Grill-Partner Maier Kiel",
  beschreibung:
    "Langer Rehm 25, 24149 Kiel-Dietrichsdorf. Täglich 11–21 Uhr. Tel. 0431 20 36 15. Kostenlose Parkplätze direkt am Laden.",
  pfad: "/kontakt",
});

/**
 * Kontakt nach PRD §6.5: Adresse, Öffnungszeiten-Tabelle, klickbares
 * Telefon + E-Mail, Anfahrt. Keine Maps-Einbettung (PRD §10) –
 * nur der Route-Button.
 */

const zeitenZeilen = [
  { label: "Täglich", wert: betrieb.oeffnungszeiten.taeglich },
  { label: "Warme Küche", wert: betrieb.oeffnungszeiten.warmeKueche },
  {
    label: betrieb.softeis.name,
    wert: `${betrieb.softeis.saison}, ${betrieb.softeis.zeiten}`,
  },
] as const;

export default function Kontakt() {
  const { oeffnungszeiten } = betrieb;
  return (
    <>
      <section>
        <Container className="py-10 md:py-14">
          <SectionEyebrow>Kontakt · Kiel-Dietrichsdorf</SectionEyebrow>
          <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-wide md:text-6xl">
            Kontakt &amp; Anfahrt
          </h1>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {/* Adresse + Kontaktwege */}
            <div className="space-y-4">
              <p className="flex items-start gap-2 font-medium">
                <PinIcon className="mt-1 h-4 w-4 shrink-0 text-maier-rot" />
                <span>
                  {betrieb.name}
                  <br />
                  {betrieb.adresse.strasse}
                  <br />
                  {betrieb.adresse.plz} {betrieb.adresse.ort} (
                  {betrieb.adresse.stadtteil})
                </span>
              </p>
              <p className="flex items-start gap-2">
                <TelefonIcon className="mt-1 h-4 w-4 shrink-0 text-maier-rot" />
                <span>
                  <a
                    href={betrieb.telefon.link}
                    className="inline-block py-1.5 font-medium underline-offset-2 hover:underline"
                  >
                    {betrieb.telefon.anzeige}
                  </a>
                  <br />
                  <a
                    href={betrieb.mobil.link}
                    className="inline-block py-1.5 underline-offset-2 hover:underline"
                  >
                    Mobil: {betrieb.mobil.anzeige}
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-2">
                <MailIcon className="mt-1 h-4 w-4 shrink-0 text-maier-rot" />
                <a
                  href={`mailto:${betrieb.email}`}
                  className="inline-block py-1.5 underline-offset-2 hover:underline"
                >
                  {betrieb.email}
                </a>
              </p>
            </div>

            {/* Öffnungszeiten-Tabelle */}
            <div className="border-2 border-cream-deep bg-white">
              <KaroKante />
              <div className="p-5">
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
                  Öffnungszeiten
                </h2>
                <table className="mt-3 w-full text-left">
                  <tbody>
                    {zeitenZeilen.map((zeile) => (
                      <tr
                        key={zeile.label}
                        className="border-b border-cream-deep last:border-b-0"
                      >
                        <th
                          scope="row"
                          className="py-2.5 pr-4 align-top font-medium"
                        >
                          {zeile.label}
                        </th>
                        <td className="py-2.5 text-ink-soft">{zeile.wert}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-sm text-ink-mute">
                  {oeffnungszeiten.tageProJahr} Tage im Jahr geöffnet – nur am{" "}
                  {oeffnungszeiten.geschlossenAm} haben wir zu.
                </p>
              </div>
            </div>
          </div>
        </Container>
        <KaroKante />
      </section>

      {/* Anfahrt: kein Maps-iframe (PRD §10), nur der Route-Button */}
      <Container className="py-12 md:py-16">
        <h2 className="font-display text-4xl font-bold uppercase tracking-wide">
          Anfahrt
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">{betrieb.parken}</p>
        <p className="mt-2 max-w-2xl text-ink-soft">
          Mit dem Bus: Haltestelle {betrieb.bushaltestelle}.
        </p>
        <div className="mt-6">
          <Button href={betrieb.routeUrl} extern>
            <RouteIcon className="h-5 w-5" />
            Route in Google Maps öffnen
          </Button>
        </div>
      </Container>
    </>
  );
}
