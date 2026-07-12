# PRD – Website-Relaunch Grill-Partner Maier

Version 1.0 · Stand: 12.07.2026 · Autor: Dominik (mit Claude)
Status: bereit für Umsetzung mit Claude Code in Cursor.
Dieses Dokument ist die **Quelle der Wahrheit** für das Projekt. Bei Widersprüchen gilt: PRD > alles andere.

---

## 1. Projekt in einem Absatz

Relaunch von **grillpartner-maier.de** für den Imbiss **Grill-Partner Maier** (Kiel-Dietrichsdorf, seit 1968). Die bestehende WordPress-Seite ist veraltet (Öffnungszeiten falsch, Angebotskalender 2024, Baustellen-Links) und wird durch eine schnelle, komplett statische Next.js-Seite ersetzt. Kernaufgaben: aktuelle Speisekarte, korrekte Öffnungszeiten & Kontakt, die Seit-1968-Geschichte, Event-Teaser, sehr gutes Design im Maier-Rot – und das alles DSGVO-sauber ohne Cookie-Banner. Bewusst **nicht** Teil von v1: Online-Bestellung, CMS, Newsletter, Chatbot, App.

---

## 2. Ausgangslage (Recherche-Stand Juli 2026)

### 2.1 Betriebsdaten (verbindliche Fakten)

| Feld | Wert |
|---|---|
| Name | Grill-Partner Maier |
| Inhaber | Roland Maier |
| Adresse | Langer Rehm 25, 24149 Kiel (Stadtteil Neumühlen-Dietrichsdorf) |
| Telefon Laden | 0431 20 36 15 (International: +49 431 203615) |
| Mobil | 0173 466 15 49 (kommt mit auf die neue Seite – bestätigt 12.07.2026) |
| E-Mail (alte Website) | maierrolandg60@aol.com – bleibt (entschieden von Dominik, 12.07.2026; optional später `info@grillpartner-maier.de` als Weiterleitung via Cloudflare Email Routing) |
| Gegründet | 1968, Familienbetrieb |
| Slogan | „Frischer geht's nicht." |
| Öffnungszeiten (Karte 2026/27) | **364 Tage im Jahr, täglich 11:00–21:00 Uhr, warme Küche bis 20:30 Uhr** |
| Geschlossener Tag | 24.12. (bestätigt 12.07.2026) |
| Softeis | Maier's Softeis: **März bis September, täglich 12:00–20:00 Uhr** |
| Außer Haus | Alle Speisen und Getränke auch zum Mitnehmen |
| Speisekarte | gültig ab 23.03.2026 (siehe `speisekarte.json`) |
| Zweites Standbein | Eventgastronomie (Firmenfeiern, Hochzeiten, Stadtfeste) in Schleswig-Holstein |
| Parken | kostenlose Parkplätze direkt am Laden (wird in Bewertungen gelobt) |

**Wichtig:** Die alte Website nennt „7 Tage die Woche, 11:00–22:00" – das ist **veraltet**. Es gelten die Zeiten der Karte 2026/27 (bis 21:00). Nirgends die alten Zeiten übernehmen.

### 2.2 Bestehende Website (wird abgelöst)

- WordPress-Seite unter https://grillpartner-maier.de/
- Probleme: veraltete Öffnungszeiten, „Angebotskalender 2024", mehrere Links auf eine Platzhalterseite `/seite-unter-bearbeitung/`, generischer Theme-Look, langsam.
- Bekannte alte URLs (für 301-Redirects, siehe §8.6):
  - `/` (Start)
  - `/kontakt/`
  - `/impressum/`
  - `/unser-hauptstandort/delizioso-menu/` (Speisekarte)
  - `/unser-hauptstandort/angebotskalender/`
  - `/seite-unter-bearbeitung/` (Newsletter, Event-Kalender u. a. zeigen hierauf)

### 2.3 Online-Reputation (Quelle für Social Proof)

- Google-Bewertung ca. **4,2★**. In Bewertungen gelobt: Currywurst, Burger, Schnitzel, sehr gute Pommes, freundlicher Service, Sauberkeit („Immer lecker, und top sauber"), kostenlose Parkplätze.
- Positionierung von außen wahrgenommen: „Deutscher Imbiss seit 1968 in Familienbesitz", freundliches, amerikanisch angehauchtes Diner-Ambiente.
- → Diese Punkte gehören auf die Startseite (Abschnitt „Das sagen unsere Gäste", ohne erfundene Zitate – siehe §6.1).

### 2.4 Social Media (nur verlinken, nichts einbetten)

| Kanal | URL | Status |
|---|---|---|
| Facebook (Hauptseite) | https://www.facebook.com/grillmaier149 | 729 Likes, „seit 1968 in Familienbesitz" |
| Facebook (zweites Profil) | https://www.facebook.com/profile.php?id=100089992320670 | Dublette → [KLÄREN: welches Profil bleibt? Anderes ggf. zusammenführen/löschen] |
| Instagram | https://www.instagram.com/grillmaier149/ | 159 Follower, 6 Posts, Bio „Frischer geht's nicht!" |
| TikTok | [KLÄREN: Handle? Alte Seite verlinkt TikTok ohne funktionierenden Link] | |

Regel: Socials erscheinen nur als Icons/Links im Footer. **Keine** Feed-Embeds (Inhalte veraltet + DSGVO).

---

## 3. Ziele & Erfolgskriterien

1. Ein Gast findet auf dem Handy in unter 10 Sekunden: Öffnungszeiten, Telefonnummer (klickbar), Speisekarte, Weg zum Laden.
2. Die Seite baut Vertrauen auf: seit 1968, Familienbetrieb, echte Fotos, echte Stärken aus Bewertungen.
3. Event-Interessenten können mit einem Klick anrufen oder mailen.
4. Technisch: Lighthouse mobil ≥ 95 in allen vier Kategorien, LCP < 2,0 s, CLS < 0,1, kein Cookie-Banner nötig.
5. SEO: alte URLs leiten per 301 weiter, Google Business Profile zeigt auf die neue Seite (Checkliste §9.4).

---

## 4. Zielgruppen

1. **Stammgäste & Anwohner Dietrichsdorf** – mobil, wollen Zeiten + Karte + „ist heute offen?".
2. **Studierende der FH Kiel** (Campus liegt in Dietrichsdorf) – preisbewusst, mittags/abends, mobil.
3. **Familien** – Kindermenü, Softeis im Sommer.
4. **Event-Kunden** – Firmen und Private in Schleswig-Holstein, wollen schnell Kontakt.

---

## 5. Marke & Design

### 5.1 Positionierung & Tonalität

- Familienbetrieb seit 1968, regional verwurzelt, ehrlich, norddeutsch-bodenständig.
- Ansprache: **Du-Form** (passt zu „Dein Partner" auf der Karte). [KLÄREN mit Papa: Du ok? Fallback: Sie]
- Sprache: warm, direkt, kurz. **Verboten:** Werbeagentur-Floskeln („kulinarische Reise", „Genussmomente", „Gaumenfreuden"), Superlativ-Stapel, Anglizismen ohne Not.
- Was wir NICHT sind: hipster, rustikal-kitschig mit Holzlatten-Overkill, anonym-modern.

### 5.2 Farben (Design-Tokens)

Alle Farben ausschließlich als Tokens im Tailwind-Theme. **Nie Hex-Werte direkt in Komponenten.**

| Token | Hex | Einsatz |
|---|---|---|
| `maier-rot` | `#C8102E` | Primärfarbe: CTAs, Links, Akzente, Karo-Kante. Vor Start einmal gegen das Logo in `assets/` abgleichen und ggf. exakt anpassen. |
| `maier-rot-dunkel` | `#A60C25` | Hover/Pressed |
| `maier-rot-hell` | `#FDECEF` | dezente rote Flächen (z. B. Hinweis-Boxen) |
| `ink` | `#1F1B16` | Haupttext (fast-schwarz, warmer Stich) |
| `ink-soft` | `#3D352D` | Sekundärtext |
| `ink-mute` | `#736A60` | Meta-Infos, Captions |
| `cream` | `#FAF6EE` | Seitenhintergrund (kein reines Weiß – wirkt klinisch) |
| `cream-deep` | `#F0E8D6` | abgesetzte Sektionen, Karten |
| `senf` | `#E4A11B` | NUR für „Tipp!"-Badges und kleine Highlights, nie als Flächenfarbe |
| `gruen` | `#4E7C4A` | Vegetarisch-Badge |
| `chili` | `#D2462A` | Schärfe-Badge (bewusst anderes Rot als Maier-Rot) |

**Einsatzregeln:**
- Maier-Rot ist dominant, aber max. **15–20 % der sichtbaren Fläche**. Wenn alles rot ist, wirkt nichts rot.
- Großflächig Rot nur: Hero-Akzent, ein CTA-Band, Footer.
- Weiß (`#FFFFFF`) nur für Karten auf Cream, sparsam.

### 5.3 Typografie

- **Display:** `Barlow Condensed` (SemiBold/Bold, Versalien für H1/H2 und Kategorie-Schilder, leicht gesperrt `tracking-wide`). Begründung: Barlow stammt aus der amerikanischen Schilder-Tradition – passt exakt zum Diner-/Imbiss-Charakter, ohne Kostüm zu sein.
- **Body:** `Barlow` (Regular/Medium) – gleiche Superfamilie, wirkt aus einem Guss.
- Einbindung ausschließlich über `next/font` (wird beim Build heruntergeladen und selbst gehostet → kein Google-CDN-Request, DSGVO-sauber).
- Preise: rechtsbündig mit **Punktlinien** (dotted leader) zwischen Gericht und Preis – wie auf klassischen Imbiss-Karten. Ziffern möglichst tabellarisch (`font-variant-numeric: tabular-nums`).
- Ein `h1` pro Seite. Klare Skala definieren (z. B. 44/32/24/18/16 mobil-first) und konsequent nutzen.
- **Bewusst dagegen entschieden:** Serif-Display auf Creme mit Terracotta-Akzent – das ist der aktuelle KI-Einheitslook und passt nicht zu einem Imbiss mit Karo-Muster.

### 5.4 Signature-Elemente (Wiedererkennung – direkt von der gedruckten Karte)

1. **Karo-Kante:** schmale rot-weiße Schachbrett-Leiste (ca. 10–14 px hoch, 2 Reihen versetzt, als CSS-Pattern oder Inline-SVG). Einsatz: Unterkante Hero, Oberkante Footer, Kopfleiste der Speisekarten-Kategorien. Sparsam – sie ist das Markenzeichen, kein Tapetenmuster.
2. **„Tipp!"-Badge:** kleines senffarbenes Badge mit Daumen (👍 als SVG-Icon, nicht Emoji) an Bestseller-Gerichten – exakt wie auf der gedruckten Karte.
3. **Kategorie-Schilder:** Kategorie-Überschriften der Speisekarte als „Schild" gestaltet (weiße Plakette mit rotem Rahmen + Sternen), angelehnt an die Label der gedruckten Karte.
4. Badges für **V** (vegetarisch, grün) und **scharf** (chili).

### 5.5 Bildsprache

- Nur echte Fotos aus `assets/` (Laden, Essen, Team). Keine Stockfotos, keine KI-generierten Bilder.
- Warm, nah am Essen, ehrlich. Bilder dürfen beschnitten werden, aber nicht gefiltert bis zur Unkenntlichkeit.
- Fehlt ein Foto für einen Abschnitt → Abschnitt so gestalten, dass er ohne Foto funktioniert, und als `[PLATZHALTER: Foto von …]` melden.

### 5.6 Anti-Patterns (hart verboten)

- Cookie-Banner (wird durch Architektur unnötig, §10)
- Dark Mode, Glassmorphism, Verlaufs-Hintergründe, Parallax
- Scroll-Animations-Orgien. Erlaubt: dezente Einblendungen + Hover-Mikrointeraktionen, `prefers-reduced-motion` wird respektiert.
- Karussells/Slider
- Nummerierte Deko-Marker (01/02/03) ohne echte Reihenfolge

---

## 6. Seitenstruktur & Inhalte

Sitemap: `/` · `/speisekarte` · `/ueber-uns` · `/events` · `/kontakt` · `/impressum` · `/datenschutz` · 404.

Copy-Entwürfe unten sind **fertige Texte** und dürfen redaktionell leicht geglättet, aber nicht in Floskel-Deutsch umgeschrieben werden. `[PLATZHALTER: …]` bleibt sichtbar stehen, bis Dominik ihn füllt.

### 6.1 Startseite `/`

Reihenfolge der Abschnitte:

1. **Hero** (Foto aus assets, links Textblock):
   - Eyebrow: „Imbiss · Kiel-Dietrichsdorf · seit 1968"
   - H1: **„Frischer geht's nicht."**
   - Sub: „Currywurst, Döner, Schnitzel, Burger – und im Sommer Maier's Softeis. Seit 1968 euer Grill am Langen Rehm."
   - CTA primär: „Zur Speisekarte" → `/speisekarte` · CTA sekundär: „0431 20 36 15" → `tel:+49431203615`
   - Badge-Zeile darunter: „364 Tage im Jahr geöffnet" · „Familienbetrieb seit 1968" · „Alles auch zum Mitnehmen"
   - Untere Hero-Kante: Karo-Kante.
2. **Öffnungszeiten-Box** (kompakt, direkt unter dem Hero): „Täglich 11:00–21:00 Uhr · Warme Küche bis 20:30 Uhr · 364 Tage im Jahr" + Adresse + Button „Route öffnen" (externer Google-Maps-Link).
3. **Bestseller** („Unsere Klassiker"): 4–6 Karten aus `speisekarte.json` (Gerichte mit `"tipp": true`), je Name, 1-Zeilen-Beschreibung, Preis „ab X,XX €", Tipp-Badge. Abschluss-Link „Ganze Speisekarte ansehen".
4. **Warum Maier** (3 Punkte, keine Icons-Stockware, lieber kleine SVGs im Karo-Stil):
   - „Seit 1968" – „Ein Familienbetrieb, drei [PLATZHALTER: Anzahl] Generationen Erfahrung am Grill."
   - „Frische, die man schmeckt" – „Pommes in Maier-Qualität, hausgemachte Soßen, alles frisch auf den Punkt."
   - „Für alle da" – „364 Tage im Jahr, Kindermenü, vegetarische Optionen – und alles auch zum Mitnehmen."
5. **Softeis-Banner** (Cream-Deep-Fläche mit Eis-Foto): „Maier's Softeis 🍦 – von März bis September, täglich 12–20 Uhr." (Icon als SVG)
6. **Das sagen unsere Gäste:** eine Zeile, keine erfundenen Zitate: „Unsere Gäste loben bei Google vor allem: die Currywurst, die frischen Pommes – und dass es bei uns immer sauber ist." Optional darunter Button „Bewertungen bei Google lesen" (externer Link). [PLATZHALTER: 1–2 echte Zitate, wenn Dominik welche auswählt]
7. **Events-Teaser:** „Grillen für euer Fest? Ob Firmenfeier, Hochzeit oder Stadtfest – Maier's Eventgastronomie kommt zu euch, in Kiel und ganz Schleswig-Holstein." CTA „Mehr zu Events" → `/events`.
8. **Anfahrt/Kontakt-Block:** Adresse, „Kostenlose Parkplätze direkt am Laden", Telefon, Route-Button.

Mobil: **Sticky Call-Bar** unten („Anrufen" + „Speisekarte") auf `/` und `/speisekarte`.

### 6.2 Speisekarte `/speisekarte`

- H1: „Unsere Speisekarte". Intro-Zeile: „Gültig ab 23.03.2026 · Alle Preise inkl. MwSt. · Alles auch zum Mitnehmen".
- **Datenquelle ausschließlich `speisekarte.json`.** Rendering: Kategorien in Kartenreihenfolge (Classics → Schnitzel → Salate → Pommes & Co → Fingerfood → Hot Dogs → Croques → Burger → Döner → Gyros → Regional → Kindermenü → Getränke).
- Sticky Kategorie-Navigation (horizontale Chips mit Anker-Links, scrollt mit).
- Jede Kategorie: Kategorie-Schild (§5.4), Items mit Punktlinie zum Preis, Varianten eingerückt, Badges (Tipp/V/scharf).
- Dips-Box am Ende (alle Soßen + Zusatz-Dip-Preise).
- Hinweisblock unten: Allergene-Hinweis („Bei Fragen zu Allergenen und Zusatzstoffen sprich uns einfach an."), Preisänderungs-Vorbehalt.
- Items mit `"pruefen": true` dürfen **nicht live gehen**, bevor sie gegen die Scans in `assets/` verifiziert wurden (Aufgabe in Phase 3, siehe PROMPTS.md).

### 6.3 Über uns `/ueber-uns`

- H1: „Seit 1968 am Langen Rehm."
- Copy-Gerüst:
  > [PLATZHALTER: Wer hat 1968 gegründet? Kurze Gründungsgeschichte, 2–3 Sätze.]
  > Heute führt Roland Maier den Betrieb [PLATZHALTER: seit wann / in wievielter Generation]. Was sich seit 1968 nicht geändert hat: Es kommt nur auf den Grill, was wir selbst gern essen – frisch, ehrlich und ohne Schnickschnack.
  > [PLATZHALTER: 1 Anekdote oder Besonderheit, z. B. Stammgäste seit Jahrzehnten, Jahrmarkt-Historie o. ä.]
- Foto-Reihe: Laden außen, Theke, Team [PLATZHALTER: Fotos].
- Abschluss-CTA: „Komm vorbei – täglich 11–21 Uhr." + Route-Button.

### 6.4 Events `/events`

- H1: „Maier's Eventgastronomie".
- Copy: „Ob Firmenfeier, Hochzeit, Vereinsfest oder Stadtfest: Wir kommen mit Grill und Team zu euch – in Kiel und ganz Schleswig-Holstein. Seit über 50 Jahren machen wir Veranstaltungen satt: [PLATZHALTER: typische Leistungen, z. B. Currywurst-Stand, Grillwagen, Getränke, Größenordnung von–bis Gäste]."
- [PLATZHALTER: 2–3 Referenzen oder Event-Fotos]
- Anfrage-Block: „Erzähl uns kurz, was ihr plant:" → Button „Anrufen: 0431 20 36 15" + Button „E-Mail schreiben" (`mailto:` mit vorbefülltem Betreff „Event-Anfrage"). **Kein Formular in v1.**

### 6.5 Kontakt `/kontakt`

- Adresse, Öffnungszeiten-Tabelle (täglich 11–21, warme Küche bis 20:30, Softeis-Saisonzeile), Telefon klickbar, E-Mail.
- Anfahrt: „Kostenlose Parkplätze direkt am Laden." + [PLATZHALTER: Buslinie/Haltestelle, falls gewünscht]
- **Keine Google-Maps-Einbettung.** Stattdessen prominenter Button „Route in Google Maps öffnen" (externer Link auf `https://www.google.com/maps/search/?api=1&query=Grill-Partner+Maier+Langer+Rehm+25+24149+Kiel`).

### 6.6 Impressum `/impressum`

Muster erzeugen mit: Grill-Partner Maier, Inhaber Roland Maier, Langer Rehm 25, 24149 Kiel, Telefon, E-Mail [PLATZHALTER: finale E-Mail], Verantwortlicher i. S. d. § 18 Abs. 2 MStV: Roland Maier (gleiche Anschrift), ggf. USt-IdNr. [PLATZHALTER: vorhanden?]. Plus Standard-Haftungshinweise. **Sichtbarer Hinweis im Code-Kommentar: Muster, keine Rechtsberatung – vor Livegang von Dominik/Papa prüfen (lassen).**

### 6.7 Datenschutz `/datenschutz`

Muster erzeugen, das zur tatsächlichen Technik passt (das macht es kurz): Verantwortlicher, Hosting (Anbieter je nach §8.7-Entscheidung, Server-Logfiles, Art. 6 Abs. 1 lit. f DSGVO, ggf. Auftragsverarbeitung/Drittlandtransfer), keine Cookies, keine Analyse-/Tracking-Tools, keine eingebetteten Drittinhalte, ausgehende Links zu Facebook/Instagram/Google Maps, Betroffenenrechte, Beschwerderecht bei der Aufsichtsbehörde (für Schleswig-Holstein: ULD, Kiel). Gleicher Prüf-Hinweis wie beim Impressum.

### 6.8 Globale Elemente

- **Header:** Logo (aus assets), Nav (Speisekarte, Über uns, Events, Kontakt), rechts roter Telefon-Button. Mobil: Menü + Telefon-Icon.
- **Footer:** Karo-Kante oben; Spalten: Adresse+Zeiten (NAP konsistent!), Kontakt, Links, Socials (Icons, `rel="noopener"`); unten Impressum/Datenschutz + „© 2026 Grill-Partner Maier".
- **404:** „Diese Seite ist leider aus. Aber die Fritteuse läuft." + Links zu Start/Speisekarte.

---

## 7. Speisekarten-Datenmodell

Datei: `speisekarte.json` im Repo-Root (bzw. `content/speisekarte.json`), typisiert über `lib/speisekarte.ts`.

Schema (informell):

```
meta { gueltigAb, allergenHinweis, mitnahmeHinweis, pruefHinweis }
dips { sorten: string[], zusatzDipPreis, extraSamurayPreis }
kategorien[] {
  id, name, beschreibung?, hinweis?,
  items[] {
    name, beschreibung?, 
    preis?  ODER  varianten[] { name, preis, vegetarisch?, hinweis? },
    vegetarisch?, scharf?, tipp?, pruefen?
  }
}
```

Regeln:
- `speisekarte.json` ist die **einzige** Quelle für Gerichte und Preise. Nichts hardcoden, nichts erfinden, nichts runden.
- `"tipp": true` steuert die Bestseller auf der Startseite.
- `"pruefen": true` = Position war auf dem Scan schwer lesbar → in Phase 3 gegen die Scans in `assets/` prüfen, dann Flag entfernen. Ungeprüfte Items im Dev-Modus sichtbar markieren.
- Preisformat auf der Seite: `X,XX €` (deutsches Komma).

---

## 8. Technik

### 8.1 Stack

- **Next.js 15** (App Router) + **TypeScript** (strict) + **Tailwind CSS v4**
- Fonts via `next/font` (Barlow Condensed + Barlow)
- Keine Datenbank, kein CMS, keine API-Routen, keine Server Actions. Alles statisch generierbar (`output: 'export'`-kompatibel bauen → hält Hosting-Optionen offen, §8.7).
- Keine zusätzlichen UI-/Icon-Bibliotheken ohne Rückfrage. Icons als eigene kleine SVG-Komponenten.

### 8.2 Ordnerstruktur (Soll)

```
app/                  (Seiten + layout.tsx, sitemap.ts, robots.ts, not-found.tsx)
components/           (Header, Footer, Hero, KaroKante, TippBadge, GerichtKarte, PreisZeile,
                       KategorieSchild, OeffnungszeitenBox, CallBar, SectionEyebrow, ...)
lib/                  (speisekarte.ts – Typen + Loader; betrieb.ts – NAP/Zeiten aus PRD §2.1)
content/speisekarte.json
public/bilder/        (optimierte Bilder)
assets/originale/     (Originalfotos + Speisekarten-Scans – NICHT deployen)
scripts/bilder-optimieren.mjs
```

### 8.3 Bild-Pipeline

- Originale liegen in `assets/originale/`. Skript `scripts/bilder-optimieren.mjs` (sharp) erzeugt pro Bild AVIF + WebP + JPEG-Fallback in 3 Breiten (480/960/1600) nach `public/bilder/`.
- Komponenten nutzen `<Image unoptimized>` bzw. `<picture>` mit `srcset` + korrektem `sizes`, feste `width/height` (kein CLS), `priority` nur fürs Hero-Bild.
- Hero-Bild-Budget: < 200 KB (größte Variante).

### 8.4 SEO-Technik

- Metadata-API pro Seite (Titles/Descriptions aus §9.1), kanonische URLs, OG-Image (statisch: Logo auf Cream mit Karo-Kante, 1200×630).
- `app/sitemap.ts` + `app/robots.ts`.
- **JSON-LD** (`FastFoodRestaurant`) im Layout: name, image, url, telephone `+49431203615`, address (PLZ 24149, Kiel, SH, DE), geo `[PLATZHALTER: Koordinaten aus Google Maps kopieren]`, openingHoursSpecification (Mo–So 11:00–21:00), priceRange `€`, servesCuisine [„Deutsch", „Döner", „Burger", „Currywurst"], foundingDate 1968, sameAs (Facebook, Instagram).

### 8.5 Barrierefreiheit

Semantisches HTML, sichtbarer Fokus-Stil (roter Ring auf Cream), Kontrast min. AA (Maier-Rot auf Cream ≈ 5,5:1 → ok für Text), Touch-Ziele ≥ 44 px, `prefers-reduced-motion` respektiert, Skip-Link, alt-Texte für alle Fotos.

### 8.6 Redirects (301, produktiv via `public/_redirects`, Spiegel in `next.config.ts`)

| Alt | Neu |
|---|---|
| `/unser-hauptstandort/delizioso-menu/` | `/speisekarte` |
| `/unser-hauptstandort/angebotskalender/` | `/angebote` |
| `/unser-hauptstandort/:rest*` | `/` |
| `/seite-unter-bearbeitung/` | `/` |
| `/kontakt/` | `/kontakt` |
| `/impressum/` | `/impressum` |

(Nach Livegang mit der Google Search Console prüfen, ob weitere alte URLs 404 werfen, und Liste ergänzen.)

### 8.7 Hosting & Domain

- Domain **grillpartner-maier.de existiert bereits** (aktuell WordPress-Hosting). [KLÄREN: Wo ist die Domain registriert / wer hat Zugang? Alter Hoster kündbar?]
- Option A: **Vercel** – bequemster Weg für Next.js. Achtung: Hobby-Plan ist offiziell nur für nicht-kommerzielle Nutzung → für die Firmenseite fair: Pro-Plan (~20 $/Monat).
- Option B (kostenlos & sauber): statischer Export (`output: 'export'`) + **Cloudflare Pages** (kommerzielle Nutzung erlaubt).
- **Entscheidung (Phase 7, 12.07.2026): Option B – Cloudflare Pages.** Redirects liegen in `public/_redirects`, Deploy via privatem GitHub-Repo. Domain-Umzug und Livegang-Schritte: siehe `LIVEGANG.md`. Recherche-Stand 12.07.2026: Nameserver liegen seit 05/2020 bei Wix, die alte Website ist faktisch offline (nginx-Leerseite, HTTPS defekt), Registrar-Zugang wird gerade geklärt.

---

## 9. SEO (lokal)

### 9.1 Titles & Descriptions (Vorschläge, je ≤ 60 / ≤ 155 Zeichen)

| Seite | Title | Description |
|---|---|---|
| `/` | Grill-Partner Maier – Imbiss in Kiel-Dietrichsdorf seit 1968 | Currywurst, Döner, Schnitzel & Burger am Langen Rehm 25. Täglich 11–21 Uhr, 364 Tage im Jahr. Alles auch zum Mitnehmen – frischer geht's nicht. |
| `/speisekarte` | Speisekarte – Grill-Partner Maier Kiel | Die komplette Karte mit Preisen: Currywurst, Döner, Gyros, Schnitzel, Burger, Croques & Kindermenü. Täglich 11–21 Uhr in Kiel-Dietrichsdorf. |
| `/ueber-uns` | Über uns – Familienbetrieb seit 1968 | Grill-Partner Maier |
| `/events` | Eventgastronomie in Kiel & Schleswig-Holstein | Grill-Partner Maier |
| `/kontakt` | Kontakt & Anfahrt – Grill-Partner Maier Kiel | Langer Rehm 25, 24149 Kiel-Dietrichsdorf. Täglich 11–21 Uhr. Tel. 0431 20 36 15. Kostenlose Parkplätze direkt am Laden. |

### 9.2 Keyword-Fokus

Imbiss Kiel Dietrichsdorf · Currywurst Kiel · Döner Kiel Ostufer · Grill Kiel · Schnitzel Kiel · Eventgastronomie Kiel/Schleswig-Holstein. Keywords natürlich in H1/Intro/Alt-Texten, kein Stuffing.

### 9.3 Struktur

Ein H1 pro Seite, sprechende H2s, NAP (Name/Adresse/Telefon) auf jeder Seite identisch formatiert (Footer).

### 9.4 Google Business Profile (Checkliste für Dominik, außerhalb des Codes)

1. Zugriff aufs Profil sichern [KLÄREN: Wer verwaltet es?]
2. Öffnungszeiten auf 11:00–21:00 korrigieren (falls dort noch 22:00 steht)
3. Website-URL prüfen, Speisekarten-Link auf `/speisekarte` setzen
4. 5–10 aktuelle Fotos hochladen, Attribute pflegen (Parkplatz, Mitnahme, vegetarische Optionen)
5. Auf neue Bewertungen antworten (kurz, freundlich, Du-Form)

---

## 10. Recht & Datenschutz (harte Regeln)

1. **Keine externen Requests im Frontend:** keine Google-Fonts vom CDN, keine Maps-iframes, keine Social-Embeds, keine Tracking-/Analyse-Skripte, keine CDNs für JS/CSS.
2. Dadurch: **keine Cookies, kein Consent-Banner.** Das ist ein Feature – nicht aufweichen.
3. Impressum & Datenschutzerklärung wie §6.6/§6.7; beide sind KI-erstellte Muster → vor Livegang prüfen (lassen).
4. Speisekarten-Seite: „Alle Preise inkl. MwSt." + Allergen-Hinweis.
5. Bewertungs-Zitate nur mit Quelle „Google-Rezension" und nur, wenn Dominik sie freigibt.

---

## 11. Nicht-Ziele (v1)

Online-Bestellung/Lieferdienst-Anbindung · Reservierung · CMS/Admin-Bereich · Newsletter · Blog · Angebotskalender (erst wenn der Pflegeprozess geklärt ist) · Mehrsprachigkeit · Chatbot · App-Verknüpfung · Login.

---

## 12. Offene Punkte (Dominik/Roland klären)

1. ~~E-Mail-Adresse für Impressum/Kontakt~~ → geklärt 12.07.2026: AOL-Adresse bleibt.
2. Welcher eine Tag im Jahr ist geschlossen?
3. Du- oder Sie-Ansprache? (Empfehlung: Du)
4. Getränkekarte: steht nicht auf dem Scan → Liste besorgen oder Kategorie weglassen?
5. `pruefen`-Positionen in `speisekarte.json` gegen die Scans checken (v. a. Croque-Namen, Regional-Gericht „Sauerfleisch", einzelne Preise).
6. Domain-Zugang: Registrar? Zugangsdaten? Alter Hoster/WordPress kündbar?
7. Google Business Profile: Wer hat Zugriff?
8. TikTok-Handle? Zweites Facebook-Profil auflösen?
9. Fotos: Laden außen/innen, Theke, Team, 5–8 Top-Gerichte, Softeis. (Handy reicht, Tageslicht, ohne Blitz.)
10. Event-Sparte: typische Leistungen, Kapazitäten, 2–3 Referenzen.
11. ~~USt-IdNr. vorhanden?~~ → geklärt 12.07.2026: erstmal keine, Abschnitt aus dem Impressum entfernt.
12. Geo-Koordinaten für JSON-LD aus Google Maps kopieren.

---

## 13. Meilensteine

Die Umsetzung läuft in 7 Phasen – die passenden Copy-Paste-Prompts stehen in `PROMPTS.md`:
Setup & Design-Fundament → Startseite → Speisekarte → Unterseiten → Recht & SEO → QA & Polish → Deploy.
