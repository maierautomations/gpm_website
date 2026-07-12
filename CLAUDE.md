# CLAUDE.md – Website Grill-Partner Maier

Relaunch von grillpartner-maier.de: statische Marketing-Website für einen Imbiss in Kiel-Dietrichsdorf (Familienbetrieb seit 1968). Kein Shop, kein CMS, keine Datenbank.

## Quellen der Wahrheit (in dieser Reihenfolge)

1. `PRD.md` – alle Anforderungen, Fakten, Copy, Design-Tokens. **Vor jeder Phase den relevanten Abschnitt lesen.**
2. `content/speisekarte.json` – einzige Quelle für Gerichte und Preise (inkl. Warmgetränke + Softeis).
3. `content/wochenangebote.json` – einzige Quelle für die 8 Themenwochen und Angebotspreise. Rotation (KW 1 = Burger Woche, 8er-Zyklus ab Anker 29.12.2025) ist gegen den gedruckten Jahresplaner 2026 verifiziert – Zyklus-Logik in `lib/wochenangebote.ts`, nicht anfassen ohne neuen Planer-Scan.
4. `assets/` – echte Fotos + Scans: Speisekarte, Angebots-Plakate (`wochenangebote/`), Jahresplaner (`kalender/`), Getränke (Referenz, wird nicht deployed).
5. `PROMPTS.md` – Phasenplan.

## Stack

- Next.js 15 (App Router) · TypeScript **strict** · Tailwind CSS v4
- Fonts: Barlow Condensed (Display) + Barlow (Body) via `next/font` – niemals Google-Fonts-CDN
- Keine API-Routen, keine Server Actions, keine DB. Alles muss mit `output: 'export'` baubar bleiben (Hosting-Entscheidung offen, PRD §8.7).
- Keine neuen Dependencies ohne kurze Begründung + Rückfrage. Icons = eigene kleine SVG-Komponenten.

## Befehle

```bash
npm run dev          # Entwicklung
npm run build        # muss nach JEDER Phase fehlerfrei laufen
npm run lint         # muss sauber sein
npx tsc --noEmit     # Typen prüfen
node scripts/bilder-optimieren.mjs   # Bilder aus assets/originale -> public/bilder
```

## Design-Regeln (Details: PRD §5)

- Farben NUR über Tailwind-Tokens (`maier-rot` #C8102E, `cream` #FAF6EE, `ink` #1F1B16, `senf`, `gruen`, `chili` …). **Nie Hex-Werte im JSX.**
- Maier-Rot = Akzent, max. ~15–20 % der Fläche. Hintergrund `cream`, nicht Weiß.
- Signature-Elemente: Karo-Kante (rot-weiß) + „Tipp!"-Badge – sparsam einsetzen, sie sind das Markenzeichen.
- Ein `h1` pro Seite. Display-Font nur für Headlines/Kategorie-Schilder.
- Mobile first (375 px), dann ≥768 / ≥1024. Touch-Ziele ≥ 44 px.
- Verboten: Dark Mode, Glassmorphism, Gradients, Parallax, Karussells, Cookie-Banner.

## Content-Regeln

- Alle UI-Texte Deutsch, **Du-Form**, bodenständig-norddeutsch. Verboten: „kulinarische Reise", „Genussmomente", „Gaumenfreuden" und ähnliche Floskeln.
- Preise/Gerichte AUSSCHLIESSLICH aus `content/speisekarte.json`, Wochenangebote aus `content/wochenangebote.json`. Nie Preise erfinden, runden oder hardcoden. Format: `X,XX €`. Stand 12.07.2026: beide komplett gegen die Scans verifiziert, keine offenen `pruefen`-Flags. Slush gibt es nicht (bestätigt von Dominik, 12.07.2026).
- Betriebsfakten (Zeiten, Adresse, Telefon) nur aus PRD §2.1, zentral in `lib/betrieb.ts` gepflegt. Öffnungszeiten sind 11:00–21:00 (NICHT 22:00 – das stand nur auf der alten Website).
- Unbekannte Fakten NIE erfinden: als `[PLATZHALTER: …]` einfügen und am Ende der Antwort auflisten. Items mit `"pruefen": true` im Dev-Modus sichtbar markieren.

## DSGVO (hart, PRD §10)

- Keinerlei externe Requests im Frontend: keine Font-/JS-/CSS-CDNs, keine Maps-iframes, keine Social-Embeds, kein Tracking, keine Cookies.
- Google Maps nur als ausgehender Link („Route öffnen").

## Arbeitsweise

- Zu Beginn jeder Phase: relevanten PRD-Abschnitt nennen, 3–5-Zeilen-Plan, dann umsetzen.
- Nach UI-Arbeit selbst kritisch prüfen: Abstände, Hierarchie, Kontrast, 375-px-Ansicht – gefundene Schwächen direkt fixen, bevor du fertig meldest.
- Kein Lorem Ipsum – echte Copy aus PRD §6 verwenden.
- Je Phase ein Git-Commit mit kurzer deutscher Message.
- Am Ende jeder Antwort: was gebaut wurde, offene `[PLATZHALTER]`, was Dominik prüfen soll.

## Nicht tun

Online-Bestellung · Reservierung · CMS · Newsletter · Blog · Mehrsprachigkeit · Chatbot · Login · Stock-/KI-Bilder erzeugen · zusätzliche Seiten oder Features „als Bonus" erfinden.
