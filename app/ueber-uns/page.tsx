import type { Metadata } from "next";
import { Bild } from "@/components/Bild";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { KaroKante } from "@/components/KaroKante";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { RouteIcon } from "@/components/icons";
import { adresseZeile, betrieb } from "@/lib/betrieb";
import { seitenMeta } from "@/lib/seo";

// Title aus PRD §9.1; die Description fehlt dort (Tabellenzeile durch
// das Pipe-Zeichen zerschnitten) – diese hier ist eigener Vorschlag.
export const metadata: Metadata = seitenMeta({
  titel: "Über uns – Familienbetrieb seit 1968 | Grill-Partner Maier",
  beschreibung:
    "Seit 1968 am Langen Rehm in Kiel-Dietrichsdorf: Grill-Partner Maier ist ein Familienbetrieb – frisch, ehrlich und ohne Schnickschnack. Täglich 11–21 Uhr.",
  pfad: "/ueber-uns",
});

/** Über uns nach PRD §6.3: Geschichte, Foto-Reihe, Abschluss-CTA. */

const fotos = [
  {
    basis: "/bilder/laden/imbiss-vorderansicht",
    alt: "Grill-Partner Maier von außen am Langen Rehm in Kiel-Dietrichsdorf",
    breiten: [480, 960, 1600],
    bildunterschrift: "Unser Laden am Langen Rehm",
  },
  {
    basis: "/bilder/laden/tresenblick",
    alt: "Blick über den Tresen bei Grill-Partner Maier",
    breiten: [480, 960, 1600],
    bildunterschrift: "An der Theke",
  },
  {
    basis: "/bilder/team/feier-das-ganze-team",
    alt: "Das ganze Team von Grill-Partner Maier",
    breiten: [480, 960],
    bildunterschrift: "Das Team",
  },
] as const;

export default function UeberUns() {
  return (
    <>
      {/* Intro + Geschichte (Copy-Gerüst aus PRD §6.3) */}
      <section>
        <Container className="py-10 md:py-14">
          <SectionEyebrow>
            Über uns · Familienbetrieb seit {betrieb.gegruendet}
          </SectionEyebrow>
          <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-wide md:text-6xl">
            Seit 1968 am Langen Rehm.
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-ink-soft">
            <p>
              Angefangen hat alles 1968: Roland Maiers Vater hat den Imbiss am
              Langen Rehm eröffnet – nichts geschenkt bekommen, sondern von
              Grund auf selbst aufgebaut.
            </p>
            <p>
              Heute führt {betrieb.inhaber} den Betrieb in zweiter Generation.
              Was sich seit 1968 nicht geändert hat: Es kommt nur auf den
              Grill, was wir selbst gern essen – frisch, ehrlich und ohne
              Schnickschnack.
            </p>
            <p>
              Und im Sommer stehen wir nicht nur am Langen Rehm: Von{" "}
              {betrieb.event.saison} sind wir mit Schwenkgrill und Imbisswagen
              auf Festen in ganz Schleswig-Holstein unterwegs – von der Kieler
              Woche bis zum Seebrückenfest in Schönberg.
            </p>
          </div>
        </Container>
        <KaroKante />
      </section>

      {/* Foto-Reihe: Laden außen, Theke, Team (PRD §6.3) */}
      <section className="bg-cream-deep/50">
        <Container className="py-12 md:py-16">
          <div className="grid gap-4 sm:grid-cols-3">
            {fotos.map((foto) => (
              <figure key={foto.basis}>
                <Bild
                  basis={foto.basis}
                  alt={foto.alt}
                  breiten={[...foto.breiten]}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="mt-2 text-sm text-ink-mute">
                  {foto.bildunterschrift}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Abschluss-CTA (PRD §6.3) */}
      <Container className="py-12 md:py-16">
        <h2 className="font-display text-4xl font-bold uppercase tracking-wide">
          Komm vorbei
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">
          {betrieb.oeffnungszeiten.kurzform}, {betrieb.oeffnungszeiten.tageProJahr}{" "}
          Tage im Jahr. Du findest uns hier: {adresseZeile()}.
        </p>
        <div className="mt-6">
          <Button href={betrieb.routeUrl} extern>
            <RouteIcon className="h-5 w-5" />
            Route öffnen
          </Button>
        </div>
      </Container>
    </>
  );
}
