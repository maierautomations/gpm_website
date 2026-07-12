import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Platzhalter } from "@/components/Platzhalter";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { betrieb } from "@/lib/betrieb";
import { seitenMeta } from "@/lib/seo";

/*
 * MUSTER, KEINE RECHTSBERATUNG – vor Livegang von Dominik/Papa prüfen
 * (lassen). KI-erstelltes Impressums-Muster nach PRD §6.6/§10.3.
 */

export const metadata: Metadata = seitenMeta({
  titel: "Impressum – Grill-Partner Maier Kiel",
  beschreibung:
    "Impressum von Grill-Partner Maier, Inhaber Roland Maier, Langer Rehm 25, 24149 Kiel.",
  pfad: "/impressum",
});

export default function Impressum() {
  const { adresse } = betrieb;
  return (
    <Container className="py-10 md:py-14">
      <SectionEyebrow>Rechtliches</SectionEyebrow>
      <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-wide md:text-6xl">
        Impressum
      </h1>

      <div className="mt-8 max-w-2xl space-y-8">
        <section>
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
            Angaben gemäß § 5 DDG
          </h2>
          <p className="mt-3">
            {betrieb.name}
            <br />
            Inhaber: {betrieb.inhaber}
            <br />
            {adresse.strasse}
            <br />
            {adresse.plz} {adresse.ort} ({adresse.stadtteilAmtlich})
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
            Kontakt
          </h2>
          <p className="mt-3">
            Telefon:{" "}
            <a
              href={betrieb.telefon.link}
              className="underline-offset-2 hover:underline"
            >
              {betrieb.telefon.anzeige}
            </a>
            <br />
            Mobil:{" "}
            <a
              href={betrieb.mobil.link}
              className="underline-offset-2 hover:underline"
            >
              {betrieb.mobil.anzeige}
            </a>
            <br />
            E-Mail:{" "}
            <Platzhalter>
              finale E-Mail-Adresse – alte Adresse weiternutzen oder neue
              einrichten? (PRD §2.1)
            </Platzhalter>
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
            Verantwortlich nach § 18 Abs. 2 MStV
          </h2>
          <p className="mt-3">
            {betrieb.inhaber}
            <br />
            {adresse.strasse}
            <br />
            {adresse.plz} {adresse.ort}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
            Umsatzsteuer-Identifikationsnummer
          </h2>
          <p className="mt-3">
            <Platzhalter>
              USt-IdNr. vorhanden? Falls ja hier eintragen, falls nein diesen
              Abschnitt entfernen.
            </Platzhalter>
          </p>
        </section>

        <section className="space-y-4 text-ink-soft">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-ink">
            Haftungshinweise
          </h2>
          <div>
            <h3 className="font-semibold text-ink">Haftung für Inhalte</h3>
            <p className="mt-1">
              Die Inhalte dieser Seiten wurden mit größter Sorgfalt erstellt.
              Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
              können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter
              sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen
              Seiten nach den allgemeinen Gesetzen verantwortlich.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-ink">Haftung für Links</h3>
            <p className="mt-1">
              Unsere Seiten enthalten Links zu externen Websites Dritter (z.
              B. Facebook, Instagram, Google Maps), auf deren Inhalte wir
              keinen Einfluss haben. Für diese fremden Inhalte ist stets der
              jeweilige Anbieter verantwortlich. Zum Zeitpunkt der Verlinkung
              waren keine Rechtsverstöße erkennbar; bei Bekanntwerden von
              Rechtsverletzungen entfernen wir derartige Links umgehend.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-ink">Urheberrecht</h3>
            <p className="mt-1">
              Die auf diesen Seiten erstellten Inhalte und Werke (Texte,
              Fotos, Gestaltung) unterliegen dem deutschen Urheberrecht.
              Vervielfältigung, Bearbeitung und Verbreitung außerhalb der
              Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung
              von {betrieb.name}.
            </p>
          </div>
        </section>
      </div>
    </Container>
  );
}
