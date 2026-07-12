# PROMPTS.md – Grill-Partner Maier mit Claude Code bauen

## Vorbereitung (einmalig, 5 Minuten)

1. Projektordner anlegen (z. B. `grillpartner-maier-web/`) und diese vier Dateien ins **Root** legen:
   `PRD.md` · `CLAUDE.md` · `PROMPTS.md` · `speisekarte.json` (kommt später nach `content/`, Claude Code verschiebt sie in Phase 1).
2. Unterordner `assets/originale/` anlegen und dort ablegen: beide **Speisekarten-Scans**, das **Logo** und alle **Fotos** (Laden, Essen, Team).
3. Ordner in Cursor öffnen, Claude Code starten.
4. Prompts unten der Reihe nach abarbeiten – **eine Phase pro Auftrag**. Nach jeder Phase: `npm run dev`, selbst anschauen (vor allem am Handy / 375 px), erst dann weiter. CLAUDE.md wird von Claude Code automatisch gelesen.

Faustregel fürs Iterieren: Screenshot machen → in den Chat ziehen → sagen, was stört. Das bringt mehr als lange Beschreibungen.

---

## Prompt 0 – Kalibrierung (nichts bauen)

```text
Lies CLAUDE.md und PRD.md vollständig. Fasse mir dann in maximal 10 Sätzen zusammen:
Was wird gebaut, für wen, was sind die 3 wichtigsten Design-Entscheidungen, und was ist
explizit NICHT Teil von v1? Nenne außerdem alle Stellen, die dir unklar oder
widersprüchlich erscheinen. Baue noch nichts.
```

→ Antwort kurz gegenlesen. Wenn das Verständnis stimmt, weiter mit Phase 1.

---

## Phase 1 – Setup & Design-Fundament

```text
Setze Phase 1 um (PRD §5 und §8):

1. Next.js 15 (App Router, TypeScript strict) + Tailwind CSS v4 aufsetzen,
   Projektstruktur wie PRD §8.2. speisekarte.json nach content/ verschieben und
   in lib/speisekarte.ts typisieren (Schema: PRD §7). lib/betrieb.ts mit allen
   Betriebsdaten aus PRD §2.1 anlegen.
2. Design-Tokens aus PRD §5.2 im Tailwind-Theme, Fonts Barlow Condensed + Barlow
   via next/font (PRD §5.3).
3. Basis-Komponenten: KaroKante, TippBadge, VegBadge, ScharfBadge, Button
   (primär/sekundär), SectionEyebrow, Container, KategorieSchild, PreisZeile
   (mit Punktlinie), OeffnungszeitenBox.
4. Header und Footer nach PRD §6.8, plus 404-Seite.
5. Eine temporäre Seite /styleguide, die alle Tokens und Komponenten zeigt.
6. scripts/bilder-optimieren.mjs (sharp) nach PRD §8.3 anlegen und einmal über
   assets/originale/ laufen lassen.

Danach: npm run build und npm run lint müssen sauber sein. Prüfe /styleguide
selbstkritisch (Kontraste, Abstände, wirkt die Karo-Kante wie auf der gedruckten
Karte?) und verbessere, bevor du fertig meldest.
```

→ Du prüfst: `/styleguide` am Handy und Desktop. Passt das Rot zum Logo? Wirkt die Karo-Kante gut?

---

## Phase 2 – Startseite

```text
Baue die Startseite exakt nach PRD §6.1 – alle 8 Abschnitte in der angegebenen
Reihenfolge, mit der Copy aus dem PRD (keine eigenen Werbetexte erfinden).
Bestseller-Karten kommen aus content/speisekarte.json (alle Items mit "tipp": true).
Mobile Sticky Call-Bar nicht vergessen. Hero-Bild aus public/bilder wählen und
mir sagen, welches du genommen hast.

Danach Selbstkritik nach CLAUDE.md-Arbeitsweise: 375 px prüfen, Hierarchie,
Weißraum, Rot-Anteil unter 20 %. Liste mir am Ende alle [PLATZHALTER] auf.
```

→ Du prüfst: Screenshot mobil + Desktop. Stört etwas? Screenshot zurückgeben (Snippets unten).

---

## Phase 3 – Speisekarte (erst prüfen, dann bauen)

```text
Phase 3, in zwei Schritten:

SCHRITT 1 – Datenprüfung: Öffne die Speisekarten-Scans in assets/originale/ und
gleiche content/speisekarte.json komplett dagegen ab – jede Kategorie, jeder Name,
jeder Preis. Besonders alle Items mit "pruefen": true (Croque-Straßennamen,
Chickenburger-Varianten, Leberkäse, Sauerfleisch). Gib mir eine Tabelle aller
Abweichungen und korrigiere die JSON erst nach meinem Ok. Flags danach entfernen.

SCHRITT 2 – Seite bauen: /speisekarte nach PRD §6.2 – Kategorien in Karten-
Reihenfolge, Sticky-Anker-Navigation, KategorieSchild, PreisZeile mit Punktlinien,
Badges (Tipp/V/scharf), Dips-Box, Hinweisblock. Sticky Call-Bar auch hier.
Die Seite muss mit 60+ Gerichten auf dem Handy übersichtlich bleiben – teste das
und optimiere, bevor du fertig meldest.
```

→ Du prüfst: Stichprobe von 10 Preisen gegen die echte Karte. Scrollt sich die Seite gut am Handy?

---

## Phase 4 – Über uns, Events, Kontakt

```text
Baue /ueber-uns, /events und /kontakt nach PRD §6.3–6.5. Copy aus dem PRD
übernehmen, alle [PLATZHALTER: …] sichtbar im Layout lassen (gelb markiert,
nur im Dev-Modus auffällig). Kontakt: keine Karten-Einbettung, nur der
Route-Button (PRD §6.5). Events: kein Formular, nur tel:- und mailto:-Buttons.
Am Ende: Liste aller offenen Platzhalter.
```

→ Du prüfst: Platzhalter-Liste mit Papa durchgehen (PRD §12) und Texte nachliefern.

---

## Phase 5 – Recht & SEO

```text
Setze PRD §6.6, §6.7, §8.4, §8.6 und §9 um:

1. /impressum und /datenschutz als Muster mit den Daten aus PRD (offene Angaben
   als [PLATZHALTER]). Kommentar im Code: „Muster, keine Rechtsberatung, vor
   Livegang prüfen lassen."
2. Metadata pro Seite mit den Titles/Descriptions aus PRD §9.1, Canonicals,
   statisches OG-Image (1200×630, Logo auf Cream mit Karo-Kante).
3. JSON-LD FastFoodRestaurant nach PRD §8.4 (Geo-Koordinaten als Platzhalter).
4. app/sitemap.ts, app/robots.ts.
5. 301-Redirects aus PRD §8.6.

Danach build prüfen und mir zeigen: gerendertes JSON-LD, alle Titles, Redirect-Liste.
```

→ Du prüfst: Impressum/Datenschutz einmal komplett lesen (und idealerweise gegenprüfen lassen).

---

## Phase 6 – QA & Polish

```text
Qualitätspass über die ganze Seite:

1. Responsive-Matrix: 375 / 768 / 1024 / 1440 px – jede Seite, Brüche fixen.
2. Accessibility: Fokus-Stile, Alt-Texte, Überschriften-Hierarchie, Touch-Ziele
   ≥ 44 px, prefers-reduced-motion, Farbkontraste (AA).
3. Performance: Bildgrößen prüfen (Hero < 200 KB), unnötiges JS raus,
   npm run build – Bundle-Größen berichten. Ziel: Lighthouse mobil ≥ 95 überall.
4. Konsistenz: NAP identisch auf allen Seiten, Öffnungszeiten überall 11–21 Uhr,
   Preise nur aus speisekarte.json, keine Floskeln aus der Verbotsliste in CLAUDE.md.

Arbeite als kritischer Reviewer: Erst vollständige Mängelliste, dann fixen,
dann Abschlussbericht.
```

→ Du prüfst: Lighthouse selbst in Chrome DevTools laufen lassen (mobil) und Werte vergleichen.

---

## Phase 7 – Deploy & Livegang

```text
Bereite den Livegang vor (PRD §8.7):

1. Empfiehl mir kurz Option A (Vercel Pro) vs. Option B (statischer Export +
   Cloudflare Pages) für unseren konkreten Fall und setze nach meiner Wahl alles um
   (Config, ggf. _redirects-Datei, Build-Test).
2. Schreib mir eine Schritt-für-Schritt-Anleitung für den Domain-Umzug von
   grillpartner-maier.de (DNS-Einträge, was beim alten Hoster zu tun ist,
   Reihenfolge, damit die Seite nie offline ist).
3. Livegang-Checkliste: alle Redirects testen, Search Console verbinden,
   Sitemap einreichen, Google Business Profile aktualisieren (PRD §9.4),
   [PLATZHALTER]-Suche über den ganzen Code (es darf keiner mehr existieren).
```

---

## Iterations-Snippets (bei Bedarf einwerfen)

**Screenshot-Feedback (der wichtigste):**
```text
Hier ein Screenshot: [Bild einfügen]. Analysiere zuerst als Design-Reviewer, was
nicht stimmt (Hierarchie, Abstände, Ausrichtung, Balance, Kontrast) – erst dann fixen.
```

**Wirkt generisch / nach KI-Baukasten:**
```text
Der Abschnitt [X] sieht aus wie jede beliebige Template-Seite. Schärfe ihn mit
unseren Signature-Elementen (PRD §5.4): Karo-Kante, Tipp-Badge, Kategorie-Schild-
Ästhetik. Entferne dafür eine Deko-Ebene, die nichts erzählt. Zeig mir vorher kurz
deinen Plan.
```

**Copy klingt nach Werbeprospekt:**
```text
Der Text in [X] klingt nach Prospekt. Schreib ihn um: kürzer, Du-Form, bodenständig
norddeutsch, konkrete Fakten statt Adjektive. Verbotsliste in CLAUDE.md beachten.
```

**Preis/Gericht ändern (später im Betrieb):**
```text
Ändere in content/speisekarte.json: [Gericht] kostet jetzt [X,XX €] / neues Gericht
[…] in Kategorie […]. Nur die JSON anfassen, nichts anderes.
```

**Zu viel Rot / zu unruhig:**
```text
Die Seite [X] hat zu viel Rot bzw. wirkt unruhig. Reduziere Maier-Rot auf Akzente
(CTAs, Badges, Karo-Kante), Flächen zurück auf cream/cream-deep, und erhöhe den
Weißraum zwischen den Abschnitten um eine Stufe.
```

**Vor jedem größeren Umbau:**
```text
Bevor du etwas änderst: Nenne mir deinen Plan in 5 Punkten und welche Dateien du
anfasst. Warte auf mein Ok.
```
