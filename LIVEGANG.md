# LIVEGANG – Deploy & Domain-Umzug grillpartner-maier.de

Anleitung für den Livegang auf **Cloudflare Pages** (Entscheidung Phase 7, PRD §8.7).
Reihenfolge einhalten – Teil B (Website online auf Vorschau-URL) funktioniert
komplett **ohne** Domain-Zugriff, Teil A kann parallel laufen.

## Ist-Zustand (recherchiert 12.07.2026)

- Die Domain ist **aktiv registriert** (DENIC-Status „connect").
- Nameserver: `ns4/ns5.wixdns.net` – **seit 20.05.2020 bei Wix**. Die Domain hängt
  also an einem Wix-Konto (mindestens die DNS-Verwaltung, wahrscheinlich auch die
  Registrierung). Da .de-Domains bei Nichtzahlung schnell gelöscht werden, zahlt
  sie vermutlich noch jemand – per Abbuchung auffindbar.
- Die **alte Website ist faktisch offline**: Über HTTP kommt nur eine leere
  „Welcome to nginx!"-Seite, HTTPS antwortet gar nicht (Zertifikat defekt/fehlt).
  → Es gibt **nichts, was beim Umzug kaputtgehen kann**. Jeder Tag ohne Umzug
  schadet eher (Google Business Profile verlinkt auf eine tote Seite).
- **E-Mail**: MX-Einträge zeigen auf Google (Google Workspace, vermutlich über
  Wix gebucht). Laut Dominik abgelaufen → alte Adresse ist tot. Lösung: siehe
  „E-Mail-Lösung" unten.
- Ein `google-site-verification`-TXT-Eintrag existiert (alte Google-Verifizierung).

---

## Teil A: Domain-Zugriff klären

**1. Registrar herausfinden (2 Minuten):**
https://webwhois.denic.de → `grillpartner-maier.de` eingeben, Captcha lösen.
Das Feld „Registrar" zeigt, bei welchem Anbieter die Domain liegt.
Steht dort Wix (o. ä.), läuft alles über ein Wix-Konto.

**2. Wix-Zugang testen:**
wix.com → „Anmelden" → „Passwort vergessen?" – nacheinander mit allen in Frage
kommenden E-Mail-Adressen probieren (deine, Papas, alte Geschäfts-Gmail).
Kommt bei einer Adresse eine Reset-Mail an, gibt es dort ein Konto.
Im Wix-Dashboard dann unter **Domains** nachsehen: Ist die Domain dort
registriert? Bis wann bezahlt?
⚠️ Hängt das Wix-Konto an der toten `@grillpartner-maier.de`-Adresse, direkt an
den Wix-Support wenden – mit Inhaber-Nachweis (Gewerbeanmeldung, Ausweis,
Telefonnummer des Betriebs). Wix hat dafür ein Konto-Wiederherstellungsverfahren.

**3. Kontoauszüge prüfen:**
Geschäfts- und Privatkonten nach wiederkehrenden Abbuchungen durchsuchen
(Suchbegriffe: „Wix", „Domain", „Hosting"). Die Abbuchung verrät, wer zahlt und
über welches Konto der Zugang läuft.

**4. Rettungsanker, falls gar kein Zugang möglich ist – AuthInfo2:**
Für .de-Domains gibt es ein offizielles DENIC-Verfahren, das **ohne jeden
Konto-Zugang** funktioniert:
1. Bei einem neuen .de-Registrar (z. B. INWX, united-domains, IONOS) einen
   Domain-Transfer beauftragen und angeben, dass kein AuthInfo-Code vorliegt.
2. Der neue Registrar beantragt einen **AuthInfo2**-Code direkt bei DENIC.
3. DENIC schickt den Code **per Brief an den eingetragenen Domaininhaber**
   (vermutlich Papa / die Imbiss-Adresse in der Wischhofstraße).
4. Mit dem Code aus dem Brief den Transfer abschließen → volle Kontrolle zurück.
Voraussetzung: Der eingetragene Inhaber ist erreichbar (Brief). Wer eingetragen
ist, weiß DENIC – im Zweifel dort anrufen (069 27235-0) und das Verfahren
schildern.

> Egal welcher Weg: Am Ende brauchst du die Möglichkeit, die **Nameserver der
> Domain zu ändern**. Mehr nicht – die Domain muss nicht zwingend umziehen.

---

## Teil B: GitHub + Cloudflare Pages einrichten (ohne Domain möglich)

**1. GitHub-Repo anlegen und pushen** (die GitHub-CLI `gh` ist noch nicht
installiert – einmalig):

```bash
brew install gh
gh auth login          # GitHub.com → HTTPS → Login per Browser
cd ~/gpm_website
gh repo create maierautomations/gpm-website --private --source=. --remote=origin --push
```

Alternative ohne CLI: auf github.com ein privates Repo `gpm-website` anlegen, dann:

```bash
git remote add origin https://github.com/maierautomations/gpm-website.git
git push -u origin main
```

**2. Cloudflare-Konto anlegen** (Free-Plan reicht): https://dash.cloudflare.com

**3. Pages-Projekt erstellen:**
Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
→ GitHub autorisieren → Repo `gpm-website` wählen. Einstellungen:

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

## E-Mail-Lösung (füllt die letzten Impressums-Platzhalter)

Die alte Workspace-Adresse ist tot. Günstigster Weg, sobald DNS bei Cloudflare liegt:

- **Cloudflare Email Routing** (kostenlos): Dashboard → Domain →
  **E-Mail** → **Email Routing** aktivieren → Adresse `info@grillpartner-maier.de`
  anlegen → Weiterleitung auf ein Gmail-Postfach (z. B. ein neues
  `grillpartner.maier@gmail.com` oder ein bestehendes). MX-/SPF-Einträge setzt
  Cloudflare automatisch. Empfangen: sofort. Fürs **Antworten** entweder einfach
  von der Gmail-Adresse antworten oder in Gmail „Senden als" einrichten.
- Alternative, falls „richtige" Postfächer gewünscht: Google Workspace neu
  buchen (~7 €/Nutzer/Monat) – lohnt nur bei echtem Bedarf.

**Danach im Code eintragen** (dann verschwinden 2 der 3 sichtbaren Platzhalter):
- `app/impressum/page.tsx` (Zeile ~67): E-Mail-Adresse
- `app/datenschutz/page.tsx` (Zeile ~54): dieselbe Adresse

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

### 4. Letzte Platzhalter schließen (Livegang-Blocker)

Stand 12.07.2026 gibt es noch **3 sichtbare** `[PLATZHALTER]` auf der Website:

| Wo | Was fehlt | Erledigt durch |
|---|---|---|
| `app/impressum/page.tsx:67` | E-Mail-Adresse | E-Mail-Lösung oben |
| `app/datenschutz/page.tsx:54` | E-Mail-Adresse | E-Mail-Lösung oben |
| `app/impressum/page.tsx:92` | USt-IdNr. vorhanden? | Papa fragen: falls ja eintragen, falls nein Abschnitt löschen |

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
