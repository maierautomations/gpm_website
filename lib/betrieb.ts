/**
 * Zentrale Betriebsfakten (NAP, Zeiten, Kontakt) aus PRD §2.1.
 * Einzige Quelle für diese Daten – nirgends hardcoden (CLAUDE.md).
 *
 * WICHTIG: Öffnungszeiten sind 11:00–21:00. Die alte Website nannte
 * 22:00 – das ist veraltet und darf nirgends auftauchen.
 */
export const betrieb = {
  name: "Grill-Partner Maier",
  inhaber: "Roland Maier",
  slogan: "Frischer geht's nicht.",
  gegruendet: 1968,

  adresse: {
    strasse: "Langer Rehm 25",
    plz: "24149",
    ort: "Kiel",
    stadtteil: "Dietrichsdorf",
    /** Amtlicher Stadtteilname (für Impressum/JSON-LD). */
    stadtteilAmtlich: "Neumühlen-Dietrichsdorf",
  },

  telefon: {
    /** Anzeigeformat wie auf der gedruckten Karte. */
    anzeige: "0431 20 36 15",
    /** Für tel:-Links (international). */
    link: "tel:+49431203615",
    international: "+49 431 203615",
  },

  /** Mobilnummer – laut Dominik (12.07.2026) mit auf die neue Seite. */
  mobil: {
    anzeige: "0173 466 15 49",
    link: "tel:+491734661549",
  },

  /** Bleibt die AOL-Adresse (entschieden von Dominik, 12.07.2026). */
  email: "maierrolandg60@aol.com",

  oeffnungszeiten: {
    /** Täglich, 364 Tage im Jahr. */
    taeglich: "11:00–21:00 Uhr",
    warmeKueche: "bis 20:30 Uhr",
    tageProJahr: 364,
    /** Der eine geschlossene Tag im Jahr (bestätigt von Dominik, 12.07.2026). */
    geschlossenAm: "24.12.",
    kurzform: "Täglich 11:00–21:00 Uhr",
  },

  softeis: {
    name: "Maier's Softeis",
    saison: "März bis September",
    zeiten: "täglich 12:00–20:00 Uhr",
  },

  mitnahme: "Alle Speisen und Getränke auch zum Mitnehmen.",
  parken: "Kostenlose Parkplätze direkt am Laden.",
  /** ÖPNV – bestätigt von Dominik (12.07.2026). */
  bushaltestelle: "Lüderitzstraße",

  /**
   * Familiengeschichte – bestätigt von Dominik (12.07.2026):
   * Opa hat 1968 gegründet (selbst aufgebaut, nicht geschenkt bekommen),
   * Roland führt den Betrieb in 2. Generation. Dominik wäre die 3.
   */
  generation: 2,

  /** Ausgehender Maps-Link – NIE als iframe einbetten (PRD §10). */
  routeUrl:
    "https://www.google.com/maps/search/?api=1&query=Grill-Partner+Maier+Langer+Rehm+25+24149+Kiel",

  /**
   * „Bewertungen bei Google lesen" (PRD §6.1, Abschnitt 6) – gleiche
   * Maps-Suche, dort hängen die Rezensionen am Firmenprofil.
   */
  bewertungenUrl:
    "https://www.google.com/maps/search/?api=1&query=Grill-Partner+Maier+Langer+Rehm+25+24149+Kiel",

  socials: {
    facebook: "https://www.facebook.com/grillmaier149",
    instagram: "https://www.instagram.com/grillmaier149/",
    // TikTok: [KLÄREN: Handle unbekannt, alte Seite verlinkt ins Leere]
  },

  event: {
    name: "Maier's Eventgastronomie",
    gebiet: "Kiel und ganz Schleswig-Holstein",
    /** Event-Fakten bestätigt von Dominik (12.07.2026). */
    saison: "Mai bis Ende September",
    leistungen:
      "Schwenkgrill mit Bratwurst und Krakauer, Pommes-Stand und Imbisswagen mit Burgern, Hot Dogs und mehr",
    referenzen: ["Kieler Woche", "Seebrückenfest in Schönberg"],
  },
} as const;

/** NAP-Zeile (Name, Adresse) – überall identisch formatieren (PRD §9.3). */
export function adresseZeile(): string {
  const { strasse, plz, ort } = betrieb.adresse;
  return `${strasse}, ${plz} ${ort}`;
}
