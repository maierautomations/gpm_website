import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { betrieb } from "@/lib/betrieb";
import { seitenMeta } from "@/lib/seo";

/*
 * MUSTER, KEINE RECHTSBERATUNG – vor Livegang von Dominik/Papa prüfen
 * (lassen). KI-erstelltes Datenschutz-Muster nach PRD §6.7/§10.3.
 * Die Erklärung passt zur tatsächlichen Technik: statische Seite ohne
 * Cookies, Tracking oder eingebettete Drittinhalte (PRD §10).
 */

export const metadata: Metadata = seitenMeta({
  titel: "Datenschutzerklärung – Grill-Partner Maier Kiel",
  beschreibung:
    "Datenschutzerklärung von Grill-Partner Maier: keine Cookies, kein Tracking, keine eingebetteten Drittinhalte.",
  pfad: "/datenschutz",
});

export default function Datenschutz() {
  const { adresse } = betrieb;
  return (
    <Container className="py-10 md:py-14">
      <SectionEyebrow>Rechtliches</SectionEyebrow>
      <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-wide md:text-6xl">
        Datenschutzerklärung
      </h1>

      <div className="mt-8 max-w-2xl space-y-8">
        <section>
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
            Verantwortlicher
          </h2>
          <p className="mt-3">
            {betrieb.inhaber}
            <br />
            {betrieb.name}
            <br />
            {adresse.strasse}
            <br />
            {adresse.plz} {adresse.ort}
            <br />
            Telefon:{" "}
            <a
              href={betrieb.telefon.link}
              className="underline-offset-2 hover:underline"
            >
              {betrieb.telefon.anzeige}
            </a>
            <br />
            E-Mail:{" "}
            <a
              href={`mailto:${betrieb.email}`}
              className="underline-offset-2 hover:underline"
            >
              {betrieb.email}
            </a>
          </p>
        </section>

        <section className="text-ink-soft">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-ink">
            Das Wichtigste vorweg
          </h2>
          <p className="mt-3">
            Diese Website ist eine rein statische Informationsseite. Sie
            setzt keine Cookies, nutzt keine Analyse- oder Tracking-Tools und
            bindet keine Inhalte von Drittanbietern ein (keine externen
            Schriften, Karten, Videos oder Social-Media-Feeds). Es gibt keine
            Kontaktformulare und keine Nutzerkonten. Personenbezogene Daten
            fallen nur in dem Umfang an, der beim Aufruf jeder Website
            technisch unvermeidbar ist (siehe Server-Logfiles).
          </p>
        </section>

        <section className="text-ink-soft">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-ink">
            Hosting und Server-Logfiles
          </h2>
          <p className="mt-3">
            Die Website wird gehostet bei Cloudflare, Inc., 101 Townsend
            St., San Francisco, CA 94107, USA (Dienst: Cloudflare Pages).
            Mit Cloudflare besteht ein Auftragsverarbeitungsvertrag nach
            Art. 28 DSGVO (Bestandteil der Cloudflare-Vertragsbedingungen,
            abrufbar unter cloudflare.com). Soweit dabei Daten in die USA
            übertragen werden, stützt sich die Übermittlung auf die
            EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO) sowie
            die Zertifizierung von Cloudflare nach dem EU-US Data Privacy
            Framework (Art. 45 DSGVO).
          </p>
          <p className="mt-3">
            Beim Aufruf der Website verarbeitet der Hoster automatisch
            Informationen in sogenannten Server-Logfiles, die Dein Browser
            übermittelt: IP-Adresse, Datum und Uhrzeit des Zugriffs,
            aufgerufene Seite, Browsertyp und -version, Betriebssystem sowie
            die zuvor besuchte Seite (Referrer). Diese Daten sind nicht
            bestimmten Personen zuordenbar und werden nicht mit anderen
            Datenquellen zusammengeführt.
          </p>
          <p className="mt-3">
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: unser
            berechtigtes Interesse an der technisch fehlerfreien Darstellung
            und der Sicherheit der Website. Cloudflare speichert diese
            Logdaten nur für einen begrenzten Zeitraum und löscht sie
            anschließend; wir selbst haben auf die Logdaten keinen Zugriff
            und führen keine eigenen Server-Logfiles.
          </p>
        </section>

        <section className="text-ink-soft">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-ink">
            Keine Cookies, kein Tracking
          </h2>
          <p className="mt-3">
            Diese Website setzt keine Cookies und verwendet keine
            Analyse-Dienste (z. B. Google Analytics) und keine
            Werbe-Tracker. Deshalb gibt es hier auch keinen Cookie-Banner –
            es gibt schlicht nichts, dem Du zustimmen müsstest. Die
            verwendeten Schriften sind lokal auf dem Server gespeichert; es
            werden keine Verbindungen zu Google Fonts oder anderen CDNs
            aufgebaut.
          </p>
        </section>

        <section className="text-ink-soft">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-ink">
            Links zu externen Seiten
          </h2>
          <p className="mt-3">
            Auf der Website verlinken wir auf unsere Profile bei Facebook und
            Instagram sowie auf Google Maps (Routenplanung und
            Bewertungen). Das sind reine Links – es werden keine Inhalte
            dieser Anbieter eingebettet und beim Besuch unserer Website keine
            Daten an sie übertragen. Erst wenn Du einen solchen Link
            anklickst, verlässt Du unsere Website; ab dann gilt die
            Datenschutzerklärung des jeweiligen Anbieters.
          </p>
        </section>

        <section className="text-ink-soft">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-ink">
            Kontaktaufnahme
          </h2>
          <p className="mt-3">
            Wenn Du uns anrufst oder eine E-Mail schreibst, verarbeiten wir
            Deine Angaben (z. B. Name, Rufnummer bzw. E-Mail-Adresse und den
            Inhalt der Anfrage) zur Bearbeitung der Anfrage. Rechtsgrundlage
            ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung oder Durchführung eines
            Vertrags, z. B. einer Event-Anfrage) bzw. Art. 6 Abs. 1 lit. f
            DSGVO. Wir löschen die Daten, sobald sie für die Bearbeitung
            nicht mehr erforderlich sind und keine gesetzlichen
            Aufbewahrungspflichten entgegenstehen.
          </p>
        </section>

        <section className="text-ink-soft">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-ink">
            Deine Rechte
          </h2>
          <p className="mt-3">
            Du hast gegenüber uns folgende Rechte hinsichtlich Deiner
            personenbezogenen Daten:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>Auskunft (Art. 15 DSGVO)</li>
            <li>Berichtigung (Art. 16 DSGVO)</li>
            <li>Löschung (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
          </ul>
          <p className="mt-3">
            Melde Dich dafür einfach telefonisch oder per E-Mail (siehe
            Verantwortlicher).
          </p>
        </section>

        <section className="text-ink-soft">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-ink">
            Beschwerderecht bei der Aufsichtsbehörde
          </h2>
          <p className="mt-3">
            Du hast außerdem das Recht, Dich bei einer
            Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO). Für
            Schleswig-Holstein zuständig:
          </p>
          <p className="mt-3">
            Unabhängiges Landeszentrum für Datenschutz Schleswig-Holstein
            (ULD)
            <br />
            Holstenstraße 98
            <br />
            24103 Kiel
            <br />
            <a
              href="https://www.datenschutzzentrum.de/"
              target="_blank"
              rel="noopener"
              className="underline-offset-2 hover:underline"
            >
              www.datenschutzzentrum.de
            </a>
          </p>
        </section>

        <p className="text-sm text-ink-mute">Stand: Juli 2026</p>
      </div>
    </Container>
  );
}
