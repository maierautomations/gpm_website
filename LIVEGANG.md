# LIVEGANG – Deploy & Domain-Umzug grillpartner-maier.de

Anleitung für den Livegang auf **Cloudflare Pages** (Entscheidung Phase 7, PRD §8.7).
Reihenfolge einhalten – Teil B (Website online auf Vorschau-URL) funktioniert
komplett **ohne** Domain-Zugriff, Teil A kann parallel laufen.

## Ist-Zustand (Stand 12.07.2026 abends, nach Wix-Login)

- **Wix-Zugang existiert** (manage.wix.com, Site „Meinewebsite", aktives
  Premium-Paket). Dort ist die **komplette DNS-Verwaltung** der Domain zugänglich
  (A, CNAME, TXT, MX frei editierbar) – **nur die Nameserver sind gesperrt**
  („NS-Einträge können nicht bearbeitet werden").
- Die Domain ist bei Wix als **„Von Drittanbieter verwaltet"** markiert: Sie ist
  **NICHT bei Wix registriert**, sondern bei einem noch unbekannten Registrar,
  und nur per Nameserver mit Wix verbunden. → Teil A unten klärt, wer es ist.
- Die Domain ist **aktiv registriert** (DENIC-Status „connect"), NS
  `ns4/ns5.wixdns.net` seit 20.05.2020. Irgendwer bezahlt sie noch.
- Die **alte Website ist faktisch offline**: Der A-Record zeigt auf `34.89.130.6`
  (fremder Google-Cloud-Server, liefert nur eine leere „Welcome to nginx!"-Seite,
  HTTPS defekt). Wix meldet dazu „Deine Domain leitet von Wix weg".
  → Es gibt **nichts, was beim Umzug kaputtgehen kann.**
- **E-Mail**: Die Google-Workspace-MX-Einträge sind Überbleibsel eines
  abgelaufenen Abos – die alte Domain-Adresse ist tot. Entschieden 12.07.2026:
  Impressum/Kontakt nutzen `maierrolandg60@aol.com` (ist im Code eingetragen).
- ⚠️ **Bei Wix nichts kündigen oder löschen**, solange die DNS-Zone dort liegt.

---

## Teil A: Domain-Kontrolle zurückholen

**DENIC-Webwhois-Ergebnis (12.07.2026):**
- **Domaininhaber: Roland Maier, Langer Rehm 25, 24149 Kiel, E-Mail
  `maierrolandg60@aol.com`** → Papa ist der eingetragene Eigentümer, mit
  Adresse und E-Mail, auf die ihr Zugriff habt. Niemand kann euch die Domain
  streitig machen; jeder Nachweis-Weg steht offen.
- Verwaltendes DENIC-Mitglied: **InterNetX GmbH, Regensburg**
  (`info@internetx.com`, +49 941 59559 482). InterNetX ist ein
  **Großhandels-Registrar ohne Endkundengeschäft** – der eigentliche Vertrag
  läuft über einen Wiederverkäufer (sehr wahrscheinlich die alte
  Webagentur/der alte Hoster, dem auch der tote Server gehört).

**Zwei Wege, parallel starten:**

**Weg 1 – Wiederverkäufer finden (schnell, wenn er auffindbar ist):**
1. Papas AOL-Postfach durchsuchen: „InterNetX", „grillpartner-maier",
   „Domain", „Rechnung", „Verlängerung". Irgendwer hat Rechnungen geschickt.
2. Papa fragen, wer die alte WordPress-Seite gebaut hat → dort anrufen und
   um eines von beidem bitten: **Nameserver auf Cloudflare umstellen** oder
   **AuthInfo-Code herausgeben**.
3. Optional: Von der AOL-Adresse (= Inhaber-Adresse) an `info@internetx.com`
   schreiben, Domain nennen und fragen, welcher Reseller sie verwaltet.

**Weg 2 – Transfer per AuthInfo2 (sicher, dauert ~1 Woche, braucht niemanden):**
1. Konto bei einem deutschen Registrar mit Endkundengeschäft anlegen –
   Empfehlung: **INWX** (inwx.de, .de ≈ 5–10 €/Jahr) oder united-domains.
2. Transfer für `grillpartner-maier.de` beauftragen, Option „AuthInfo2 /
   kein AuthInfo-Code vorhanden" wählen.
3. DENIC schickt den Code **per Brief an Papa** (Langer Rehm 25 – die
   Inhaber-Adresse stimmt laut Whois!).
4. Code eingeben → Transfer läuft durch → im neuen Registrar-Konto die
   **Nameserver auf Cloudflare** stellen. Fertig.

> Ziel in beiden Fällen: die **Nameserver auf Cloudflare umstellen** können.
> Weg 2 immer starten, wenn Weg 1 nicht binnen 1–2 Tagen zum Erfolg führt.

---

## Teil B: GitHub + Cloudflare Pages — ✅ komplett erledigt (12.07.2026)

- GitHub-Repo: `https://github.com/maierautomations/gpm_website` (privat)
- Cloudflare-Pages-Projekt `gpm-website`, verbunden mit dem Repo
- **Live-Vorschau: https://gpm-website.pages.dev** – alle 10 Seiten, alle
  11 Redirect-Regeln und die 404-Seite getestet, alles grün.
- **Updates künftig:** einfach auf `main` pushen → Cloudflare baut und
  deployed automatisch (~2–3 Min). Pushes auf andere Branches bekommen
  eigene Vorschau-URLs.

Die folgenden Schritte 2–4 sind damit erledigt und bleiben nur als Referenz:

**2. Cloudflare-Konto anlegen** (Free-Plan reicht): https://dash.cloudflare.com

**3. Pages-Projekt erstellen:**
Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
→ GitHub autorisieren → Repo `gpm_website` wählen. Einstellungen:

| Feld | Wert |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Environment variable | `NODE_VERSION` = `22` |

**4. Deploy abwarten** → die Seite läuft sofort unter
`https://gpm-website.pages.dev` (o. ä.). **Diese Vorschau in Ruhe prüfen**
(alle Seiten, 375-px-Ansicht, Redirects: `…pages.dev/kontakt/` muss auf
`/kontakt` umleiten). Ab jetzt deployed jeder `git push` automatisch.

---

## Teil C: DNS-Umzug zu Cloudflare (erst wenn Teil A geklärt ist)

> **Plan B — ✅ umgesetzt (12.07.2026, ~21:20 Uhr):**
> `www.grillpartner-maier.de` ist live! Im Wix-DNS zeigt der www-CNAME jetzt
> auf `gpm-website.pages.dev`, die Custom Domain ist in Cloudflare Pages
> „Active", Zertifikat gültig bis 10.10.2026. Alle Seiten und Redirects über
> www getestet – grün. **Die Hauptdomain ohne www bleibt tot**, bis die
> Nameserver umgestellt sind (Teil A/Weg 1+2 weiterverfolgen!). Nach dem
> NS-Wechsel: www-CNAME zeigt dann via Cloudflare-DNS weiter auf Pages,
> zusätzlich Apex verbinden + Redirect www→Apex einrichten (Schritt 6 unten).

Reihenfolge so einhalten, dann gibt es keinen Moment, in dem etwas Neues offline
ist (die alte Seite ist ohnehin schon tot):

1. **Domain bei Cloudflare hinzufügen:** Dashboard → **Add a domain** →
   `grillpartner-maier.de` → Free-Plan. Cloudflare scannt die bestehenden
   DNS-Einträge vom Wix-DNS.
2. **DNS-Einträge aufräumen, BEVOR die Nameserver umgestellt werden:**
   - Alten `A`-Eintrag (`34.89.130.6` – der tote nginx-Server) **löschen**.
   - Die alten Google-`MX`-Einträge und den SPF-TXT (`v=spf1 include:_spf.google.com ~all`)
     **löschen** – das Workspace-Abo ist tot, die Einträge sind Datenmüll.
     (Email Routing in Schritt 7 setzt eigene MX-Einträge.)
   - Den TXT-Eintrag `google-site-verification=…` **behalten** (schadet nicht,
     nützt evtl. beim Zugriff auf alte Google-Dienste).
3. Cloudflare zeigt jetzt **zwei Nameserver** an (z. B. `xyz.ns.cloudflare.com`).
4. **Beim Registrar** (Wix o. a., siehe Teil A) die Nameserver der Domain auf
   diese beiden Cloudflare-Nameserver umstellen.
   Bei Wix: **Domains** → Domain wählen → **Advanced/Nameserver** → ändern.
5. Warten, bis Cloudflare die Domain als „Active" meldet (bei .de meist unter
   1 Stunde, maximal 24 h). Prüfen: `dig +short NS grillpartner-maier.de`
6. **Domain mit Pages verbinden:** Pages-Projekt → **Custom domains** →
   `grillpartner-maier.de` hinzufügen (Cloudflare legt den DNS-Eintrag selbst an).
   Dann für www: DNS → Eintrag `CNAME www → grillpartner-maier.de` (Proxy an) und
   unter **Rules → Redirect Rules** eine Regel anlegen:
   *Wenn Hostname = `www.grillpartner-maier.de`* → *301 zu
   `https://grillpartner-maier.de` + Pfad beibehalten* („Preserve query string"
   aktivieren). Kanonische Domain ist die Apex-Domain (so stehen auch die
   Canonical-URLs im Code, `lib/seo.ts`).
7. **E-Mail-Lösung aktivieren** (siehe unten) – geht erst, wenn DNS bei
   Cloudflare liegt.
8. HTTPS testet Cloudflare automatisch (Universal SSL, dauert nach
   Domain-Verbindung wenige Minuten).

---

## E-Mail – ✅ entschieden (12.07.2026)

Impressum, Datenschutz, Kontakt, Events und Footer nutzen einheitlich
`maierrolandg60@aol.com` (zentral in `lib/betrieb.ts`).

Optional für später, sobald DNS bei Cloudflare liegt: **Cloudflare Email
Routing** (kostenlos) – `info@grillpartner-maier.de` als Weiterleitung auf die
AOL-Adresse anlegen (Dashboard → Domain → E-Mail → Email Routing; MX-/SPF-Einträge
setzt Cloudflare automatisch). Dann wirkt die Adresse professioneller, ohne dass
sich am Postfach etwas ändert – bei Bedarf einfach in `lib/betrieb.ts` tauschen.

---

## Teil D: Livegang-Checkliste

### 1. Redirects testen (nach Teil C, alle müssen `301` + korrektes `location` liefern)

```bash
for url in \
  "https://grillpartner-maier.de/unser-hauptstandort/delizioso-menu/" \
  "https://grillpartner-maier.de/unser-hauptstandort/angebotskalender/" \
  "https://grillpartner-maier.de/unser-hauptstandort/irgendwas-altes" \
  "https://grillpartner-maier.de/seite-unter-bearbeitung/" \
  "https://grillpartner-maier.de/kontakt/" \
  "https://grillpartner-maier.de/impressum/" \
  "https://www.grillpartner-maier.de/speisekarte" \
  "http://grillpartner-maier.de/"; do
  echo "== $url"; curl -sI "$url" | grep -iE "^(HTTP|location)"
done
```

Erwartung: `delizioso-menu` → `/speisekarte`, `angebotskalender` → `/angebote`,
Rest von `/unser-hauptstandort/` und `/seite-unter-bearbeitung/` → `/`,
Trailing-Slash-URLs → ohne Slash, `www` → Apex, `http` → `https`.

### 2. Google Search Console

- https://search.google.com/search-console → Property-Typ **Domain** →
  `grillpartner-maier.de` → Verifizierung per DNS-TXT (bei Cloudflare-DNS:
  Eintrag einfügen, fertig).
- Sitemap einreichen: `https://grillpartner-maier.de/sitemap.xml`
- Nach 1–2 Wochen unter „Seiten"/„Abdeckung" prüfen, ob alte URLs 404 werfen →
  fehlende Redirects in `public/_redirects` **und** `next.config.ts` ergänzen
  (PRD §8.6).

### 3. Google Business Profile (PRD §9.4)

- [ ] Zugriff aufs Profil sichern (business.google.com – klären, wer es verwaltet;
      ggf. „Inhaberschaft beanspruchen")
- [ ] Öffnungszeiten korrigieren: **11:00–21:00** (falls noch 22:00 drinsteht)
- [ ] Website-URL prüfen: `https://grillpartner-maier.de`
- [ ] Speisekarten-Link setzen: `https://grillpartner-maier.de/speisekarte`
- [ ] 5–10 aktuelle Fotos hochladen, Attribute pflegen (Parkplatz, Mitnahme, vegetarisch)
- [ ] Auf neue Bewertungen antworten (kurz, freundlich, Du-Form)

### 4. Letzte Platzhalter schließen — ✅ erledigt (12.07.2026)

Alle sichtbaren `[PLATZHALTER]` sind raus: E-Mail (`maierrolandg60@aol.com`)
ist in Impressum + Datenschutz eingetragen, der USt-IdNr.-Abschnitt wurde
entfernt (keine vorhanden).

Nicht blockierend (nur Code-Kommentare, unsichtbar): echtes Logo
(`components/Header.tsx`, OG-Image in `lib/seo.ts`) und Softeis-Foto
(`app/page.tsx`) – nachliefern, wenn vorhanden.

Vor dem Livegang außerdem: **Impressum + Datenschutzerklärung prüfen (lassen)** –
beides sind KI-erstellte Muster, keine Rechtsberatung (PRD §10.3).

Finaler Check, dass nichts übersehen wurde:

```bash
grep -rn "PLATZHALTER" app components lib content
```

→ darf nur noch die Treffer in `components/Platzhalter.tsx` selbst zeigen
(die Komponente kann nach dem letzten Einsatz ganz entfernt werden).
