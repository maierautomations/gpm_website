import type { Metadata } from "next";
import { Bild } from "@/components/Bild";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { KaroKante } from "@/components/KaroKante";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MailIcon, TelefonIcon } from "@/components/icons";
import { betrieb } from "@/lib/betrieb";
import { seitenMeta } from "@/lib/seo";

// Title aus PRD §9.1 (ohne Marken-Suffix, sonst > 60 Zeichen); die
// Description fehlt dort (Tabellenzeile durch das Pipe-Zeichen
// zerschnitten) – diese hier ist eigener Vorschlag.
export const metadata: Metadata = seitenMeta({
  titel: "Eventgastronomie in Kiel & Schleswig-Holstein",
  beschreibung:
    "Ob Firmenfeier, Hochzeit oder Stadtfest: Maier's Eventgastronomie kommt mit Grill und Team zu euch – in Kiel und ganz Schleswig-Holstein. Tel. 0431 20 36 15.",
  pfad: "/events",
});

/** Events nach PRD §6.4: Copy, Event-Fotos, Anfrage-Block ohne Formular. */

const fotos = [
  {
    basis: "/bilder/event/imbisswagen-tag",
    alt: "Imbisswagen von Grill-Partner Maier im Einsatz",
    breiten: [480, 960, 1600],
  },
  {
    basis: "/bilder/event/doenerwagen",
    alt: "Dönerwagen von Grill-Partner Maier auf einer Veranstaltung",
    breiten: [480, 960],
  },
  {
    basis: "/bilder/event/feier-menschenmenge",
    alt: "Volle Veranstaltung mit Gästen vor den Ständen von Grill-Partner Maier",
    breiten: [480, 960],
  },
] as const;

export default function Events() {
  return (
    <>
      {/* Intro (Copy aus PRD §6.4) */}
      <section>
        <Container className="py-10 md:py-14">
          <SectionEyebrow>Events · {betrieb.event.gebiet}</SectionEyebrow>
          <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-wide md:text-6xl">
            {betrieb.event.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-soft">
            Ob Firmenfeier, Hochzeit, Vereinsfest oder Stadtfest: Wir kommen
            mit Grill und Team zu euch – in Kiel und ganz Schleswig-Holstein.
            Seit über 50 Jahren machen wir Veranstaltungen satt: mit{" "}
            {betrieb.event.leistungen}.
          </p>
        </Container>
        <KaroKante />
      </section>

      {/* Event-Fotos (PRD §6.4: „2–3 Referenzen oder Event-Fotos") */}
      <section className="bg-cream-deep/50">
        <Container className="py-12 md:py-16">
          <div className="grid gap-4 sm:grid-cols-3">
            {fotos.map((foto) => (
              <Bild
                key={foto.basis}
                basis={foto.basis}
                alt={foto.alt}
                breiten={[...foto.breiten]}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-ink-soft">
            Von {betrieb.event.saison} sind wir draußen unterwegs – ihr findet
            uns zum Beispiel auf der {betrieb.event.referenzen[0]} und beim{" "}
            {betrieb.event.referenzen[1]}.
          </p>
        </Container>
      </section>

      {/* Anfrage-Block: kein Formular in v1, nur Anruf + E-Mail (PRD §6.4) */}
      <Container className="py-12 md:py-16">
        <h2 className="font-display text-4xl font-bold uppercase tracking-wide">
          Erzähl uns kurz, was ihr plant
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">
          Ruf einfach an oder schreib uns eine E-Mail – wir melden uns und
          besprechen alles Weitere.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={betrieb.telefon.link}>
            <TelefonIcon className="h-5 w-5" />
            Anrufen: {betrieb.telefon.anzeige}
          </Button>
          <Button
            href={`mailto:${betrieb.email}?subject=${encodeURIComponent("Event-Anfrage")}`}
            variante="sekundaer"
          >
            <MailIcon className="h-5 w-5" />
            E-Mail schreiben
          </Button>
        </div>
      </Container>
    </>
  );
}
