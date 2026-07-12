import type { Metadata } from "next";
import { ScharfBadge, TippBadge, VegBadge } from "@/components/Badges";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { KaroKante } from "@/components/KaroKante";
import { KategorieSchild } from "@/components/KategorieSchild";
import { OeffnungszeitenBox } from "@/components/OeffnungszeitenBox";
import { PreisZeile } from "@/components/PreisZeile";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { RouteIcon, TelefonIcon } from "@/components/icons";
import { betrieb } from "@/lib/betrieb";
import { speisekarte } from "@/lib/speisekarte";

/**
 * TEMPORÄRE Styleguide-Seite (Phase 1) – zeigt alle Tokens und
 * Komponenten. Vor Livegang entfernen (Phase 6/7).
 */

export const metadata: Metadata = {
  title: "Styleguide (intern) – Grill-Partner Maier",
  robots: { index: false, follow: false },
  // Sonst erbt die Seite das Canonical der Startseite aus dem Layout.
  alternates: { canonical: null },
};

const farben = [
  { name: "maier-rot", klasse: "bg-maier-rot", hell: true },
  { name: "maier-rot-dunkel", klasse: "bg-maier-rot-dunkel", hell: true },
  { name: "maier-rot-hell", klasse: "bg-maier-rot-hell", hell: false },
  { name: "ink", klasse: "bg-ink", hell: true },
  { name: "ink-soft", klasse: "bg-ink-soft", hell: true },
  { name: "ink-mute", klasse: "bg-ink-mute", hell: true },
  { name: "cream", klasse: "bg-cream", hell: false },
  { name: "cream-deep", klasse: "bg-cream-deep", hell: false },
  { name: "senf", klasse: "bg-senf", hell: false },
  { name: "gruen", klasse: "bg-gruen", hell: true },
  { name: "chili", klasse: "bg-chili", hell: true },
] as const;

function Abschnitt({
  titel,
  children,
}: {
  titel: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 font-display text-2xl font-bold uppercase tracking-wide text-ink">
        {titel}
      </h2>
      {children}
    </section>
  );
}

export default function Styleguide() {
  // Echte Beispieldaten aus der Speisekarte (nie Preise erfinden):
  const classics = speisekarte.kategorien.find((k) => k.id === "classics");
  const currywurst = classics?.items.find((i) => i.tipp);
  const curryBox = classics?.items.find((i) => i.varianten);
  const kombi = speisekarte.kategorien
    .flatMap((k) => k.items)
    .find((i) => i.scharf);
  const veggie = speisekarte.kategorien
    .flatMap((k) => k.items)
    .find((i) => i.vegetarisch && !i.varianten);

  return (
    <Container className="py-10">
      <SectionEyebrow>Intern · Phase 1</SectionEyebrow>
      <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-wide">
        Styleguide
      </h1>
      <p className="mt-2 max-w-xl text-ink-soft">
        Alle Design-Tokens und Basis-Komponenten. Diese Seite ist temporär und
        fliegt vor dem Livegang raus.
      </p>

      <Abschnitt titel="Farben (PRD §5.2)">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {farben.map((farbe) => (
            <div
              key={farbe.name}
              className={`${farbe.klasse} border border-cream-deep p-4`}
            >
              <span
                className={`font-mono text-sm ${farbe.hell ? "text-cream" : "text-ink"}`}
              >
                {farbe.name}
              </span>
            </div>
          ))}
        </div>
      </Abschnitt>

      <Abschnitt titel="Typografie (PRD §5.3)">
        <div className="space-y-3">
          <p className="font-display text-5xl font-bold uppercase tracking-wide">
            H1 Display 44 – {betrieb.slogan}
          </p>
          <p className="font-display text-3xl font-bold uppercase tracking-wide">
            H2 Display 32 – Unsere Klassiker
          </p>
          <p className="font-display text-2xl font-semibold uppercase tracking-wide">
            H3 Display 24 – Kategorie
          </p>
          <p className="text-lg">
            Body 18 – Currywurst, Döner, Schnitzel, Burger – seit 1968 euer
            Grill am Langen Rehm.
          </p>
          <p className="text-base">
            Body 16 – Alle Speisen und Getränke auch zum Mitnehmen.
          </p>
          <p className="text-sm text-ink-mute">
            Meta 14 (ink-mute) – Gültig ab 23.03.2026
          </p>
        </div>
      </Abschnitt>

      <Abschnitt titel="Karo-Kante (PRD §5.4)">
        <KaroKante />
      </Abschnitt>

      <Abschnitt titel="Badges (PRD §5.4)">
        <div className="flex flex-wrap items-center gap-4">
          <TippBadge />
          <VegBadge />
          <ScharfBadge />
        </div>
      </Abschnitt>

      <Abschnitt titel="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/speisekarte">Zur Speisekarte</Button>
          <Button href={betrieb.telefon.link} variante="sekundaer">
            <TelefonIcon className="h-5 w-5" />
            {betrieb.telefon.anzeige}
          </Button>
          <Button href={betrieb.routeUrl} variante="sekundaer" extern>
            <RouteIcon className="h-5 w-5" />
            Route öffnen
          </Button>
        </div>
      </Abschnitt>

      <Abschnitt titel="Kategorie-Schild (PRD §5.4)">
        <div className="flex flex-wrap gap-4">
          <KategorieSchild>Classics</KategorieSchild>
          <KategorieSchild>Croques &amp; Cröqchen</KategorieSchild>
        </div>
      </Abschnitt>

      <Abschnitt titel="Preis-Zeilen (echte Daten aus speisekarte.json)">
        <div className="max-w-2xl border-2 border-cream-deep bg-white p-6">
          {currywurst && <PreisZeile gericht={currywurst} />}
          {veggie && <PreisZeile gericht={veggie} />}
          {kombi && <PreisZeile gericht={kombi} />}
          {curryBox && <PreisZeile gericht={curryBox} />}
        </div>
      </Abschnitt>

      <Abschnitt titel="Öffnungszeiten-Box (PRD §6.1)">
        <OeffnungszeitenBox />
      </Abschnitt>

      <Abschnitt titel="Eyebrow">
        <SectionEyebrow>
          Imbiss · Kiel-Dietrichsdorf · seit {betrieb.gegruendet}
        </SectionEyebrow>
      </Abschnitt>
    </Container>
  );
}
