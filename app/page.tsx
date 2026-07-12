import Link from "next/link";
import { BestsellerKarte } from "@/components/BestsellerKarte";
import { Bild } from "@/components/Bild";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { KaroKante } from "@/components/KaroKante";
import { OeffnungszeitenBox } from "@/components/OeffnungszeitenBox";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { StickyCallBar } from "@/components/StickyCallBar";
import {
  EisIcon,
  FlammeIcon,
  HerzIcon,
  PinIcon,
  RouteIcon,
  SternIcon,
  TelefonIcon,
} from "@/components/icons";
import { adresseZeile, betrieb } from "@/lib/betrieb";
import { getBestseller } from "@/lib/speisekarte";

/** Startseite nach PRD §6.1 – 8 Abschnitte in fester Reihenfolge. */

const heroBadges = [
  "364 Tage im Jahr geöffnet",
  "Familienbetrieb seit 1968",
  "Alles auch zum Mitnehmen",
] as const;

/**
 * Echte Google-Rezensionen, von Dominik ausgewählt (12.07.2026) und aus
 * dem Englischen übersetzt. Nachnamen aus Datenschutz-Vorsicht abgekürzt.
 */
const gaesteZitate = [
  {
    name: "Mohammad B.",
    text: "Die Burger kann ich zu 100 % empfehlen. Freundliche amerikanische Atmosphäre, viele Parkplätze vorhanden. Richtig schnell und lecker.",
  },
  {
    name: "Raymond Z.",
    text: "Freundlicher Imbiss mit typischen Grillgerichten wie Burgern, Hot Dogs, Döner und Gyros. Faire Preise, schön eingerichtet und immer sauber.",
  },
  {
    name: "Rob J.",
    text: "Einen weiteren Besuch wert. Was für großartige Burger!",
  },
] as const;

const warumMaier = [
  {
    titel: "Seit 1968",
    text: "Ein Familienbetrieb, zwei Generationen Erfahrung am Grill.",
    Icon: SternIcon,
  },
  {
    titel: "Frische, die man schmeckt",
    text: "Pommes in Maier-Qualität, hausgemachte Soßen, alles frisch auf den Punkt.",
    Icon: FlammeIcon,
  },
  {
    titel: "Für alle da",
    text: "364 Tage im Jahr, Kindermenü, vegetarische Optionen – und alles auch zum Mitnehmen.",
    Icon: HerzIcon,
  },
] as const;

export default function Startseite() {
  // PRD §6.1: 4–6 Karten. Es gibt mehr Tipp-Gerichte auf der Karte –
  // gezeigt werden die ersten 6 in Kartenreihenfolge.
  const bestseller = getBestseller().slice(0, 6);

  return (
    <>
      {/* 1. Hero */}
      <section>
        <Container className="py-10 md:py-14">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <SectionEyebrow>
                Imbiss · Kiel-Dietrichsdorf · seit {betrieb.gegruendet}
              </SectionEyebrow>
              <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-wide md:text-6xl">
                {betrieb.slogan}
              </h1>
              <p className="mt-4 max-w-xl text-lg text-ink-soft">
                Currywurst, Döner, Schnitzel, Burger – und im Sommer
                Maier&rsquo;s Softeis. Seit 1968 euer Grill am Langen Rehm.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/speisekarte">Zur Speisekarte</Button>
                <Button href={betrieb.telefon.link} variante="sekundaer">
                  <TelefonIcon className="h-5 w-5" />
                  {betrieb.telefon.anzeige}
                </Button>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {heroBadges.map((badge) => (
                  <li
                    key={badge}
                    className="bg-cream-deep px-3 py-1.5 text-sm font-medium text-ink-soft"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
            </div>
            <Bild
              basis="/bilder/essen/schwenkgrill-voll"
              alt="Voller Schwenkgrill mit Bratwürsten, Nackensteaks und Brötchen bei Grill-Partner Maier"
              sizes="(min-width: 768px) 50vw, 100vw"
              prioritaet
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Container>
        <KaroKante />
      </section>

      {/* 2. Öffnungszeiten-Box */}
      <Container className="py-8">
        <OeffnungszeitenBox />
      </Container>

      {/* 2b. Wochenangebote-Teaser (ergänzt 12.07.2026): gleiche rote
          Rahmen-Optik wie die „Diese Woche“-Box auf /angebote */}
      <Container className="pb-8">
        <div className="flex flex-col items-start gap-5 border-2 border-maier-rot bg-white p-5 sm:flex-row sm:items-center sm:justify-between md:p-7">
          <div>
            <SectionEyebrow>Wochenangebote · Jeden Montag neu</SectionEyebrow>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide">
              Jede Woche ein anderes Thema
            </h2>
            <p className="mt-2 max-w-xl text-lg text-ink-soft">
              Acht Themenwochen im festen Wechsel – Burger, Döner, Schnitzel,
              Croques &amp; Co. als Menü-Angebote, die ganze Woche lang.
            </p>
          </div>
          <Button href="/angebote" className="shrink-0">
            Zu den Angeboten
          </Button>
        </div>
      </Container>

      {/* 3. Bestseller */}
      <section className="bg-cream-deep/50">
        <Container className="py-12 md:py-16">
          <SectionEyebrow>Bestseller</SectionEyebrow>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-wide">
            Unsere Klassiker
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bestseller.map((gericht) => (
              <BestsellerKarte key={gericht.name} gericht={gericht} />
            ))}
          </div>
          <div className="mt-8">
            <Button href="/speisekarte" variante="sekundaer">
              Ganze Speisekarte ansehen
            </Button>
          </div>
        </Container>
      </section>

      {/* 4. Warum Maier */}
      <Container className="py-12 md:py-16">
        <h2 className="font-display text-4xl font-bold uppercase tracking-wide">
          Warum Maier
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {warumMaier.map(({ titel, text, Icon }) => (
            <div key={titel}>
              <div className="inline-flex h-12 w-12 items-center justify-center border-2 border-maier-rot bg-white text-maier-rot">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-wide">
                {titel}
              </h3>
              <p className="mt-1 text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* 5. Softeis-Banner – [PLATZHALTER: Foto vom Softeis] fehlt in assets,
          daher Gestaltung ohne Foto (PRD §5.5) */}
      <Container className="pb-12 md:pb-16">
        <div className="flex flex-col items-start gap-4 bg-cream-deep p-6 sm:flex-row sm:items-center md:p-8">
          <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center bg-white text-maier-rot">
            <EisIcon className="h-8 w-8" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-wide">
              {betrieb.softeis.name}
            </h2>
            <p className="mt-1 text-lg text-ink-soft">
              Von {betrieb.softeis.saison}, {betrieb.softeis.zeiten}.
            </p>
          </div>
        </div>
      </Container>

      {/* 6. Das sagen unsere Gäste */}
      <Container className="pb-12 md:pb-16">
        <h2 className="font-display text-4xl font-bold uppercase tracking-wide">
          Das sagen unsere Gäste
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          Unsere Gäste loben bei Google vor allem die Burger, die fairen
          Preise – und dass es bei uns immer sauber ist.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {gaesteZitate.map((zitat) => (
            <figure
              key={zitat.name}
              className="flex flex-col border-2 border-cream-deep bg-white p-5"
            >
              <div className="flex gap-0.5 text-senf">
                {Array.from({ length: 5 }, (_, i) => (
                  <SternIcon key={i} aria-hidden="true" className="h-4 w-4" />
                ))}
                <span className="sr-only">5 von 5 Sternen</span>
              </div>
              <blockquote className="mt-3 flex-1 text-ink-soft">
                „{zitat.text}“
              </blockquote>
              <figcaption className="mt-3 text-sm font-medium text-ink-mute">
                {zitat.name} · Google-Rezension
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink-mute">
          Aus dem Englischen übersetzt.
        </p>
        <div className="mt-5">
          <Button href={betrieb.bewertungenUrl} variante="sekundaer" extern>
            Bewertungen bei Google lesen
          </Button>
        </div>
      </Container>

      {/* 7. Events-Teaser – das eine erlaubte rote CTA-Band (PRD §5.2) */}
      <section className="bg-maier-rot text-cream">
        <Container className="py-12 md:py-14">
          <h2 className="font-display text-4xl font-bold uppercase tracking-wide">
            Grillen für euer Fest?
          </h2>
          <p className="mt-3 max-w-2xl text-lg">
            Ob Firmenfeier, Hochzeit oder Stadtfest – Maier&rsquo;s
            Eventgastronomie kommt zu euch, in Kiel und ganz Schleswig-Holstein.
          </p>
          <Link
            href="/events"
            className="mt-6 inline-flex min-h-11 items-center justify-center bg-cream px-6 py-2.5 font-display text-lg font-semibold uppercase tracking-wide text-maier-rot transition-colors hover:bg-cream-deep"
          >
            Mehr zu Events
          </Link>
        </Container>
      </section>

      {/* 8. Anfahrt/Kontakt-Block */}
      <Container className="py-12 md:py-16">
        <h2 className="font-display text-4xl font-bold uppercase tracking-wide">
          So findest du uns
        </h2>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <p className="flex items-start gap-2 font-medium">
              <PinIcon className="mt-1 h-4 w-4 shrink-0 text-maier-rot" />
              <span>
                {betrieb.name} · {adresseZeile()}
              </span>
            </p>
            <p className="pl-6 text-ink-soft">{betrieb.parken}</p>
            <p className="flex items-start gap-2 pt-1">
              <TelefonIcon className="mt-1 h-4 w-4 shrink-0 text-maier-rot" />
              <span>
                <a
                  href={betrieb.telefon.link}
                  className="py-1.5 font-medium underline-offset-2 hover:underline"
                >
                  {betrieb.telefon.anzeige}
                </a>
                {" · "}
                <a
                  href={betrieb.mobil.link}
                  className="py-1.5 underline-offset-2 hover:underline"
                >
                  Mobil: {betrieb.mobil.anzeige}
                </a>
              </span>
            </p>
          </div>
          <Button href={betrieb.routeUrl} extern>
            <RouteIcon className="h-5 w-5" />
            Route öffnen
          </Button>
        </div>
      </Container>

      {/* Mobile Sticky Call-Bar (PRD §6.1) */}
      <StickyCallBar />
    </>
  );
}
