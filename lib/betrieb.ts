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
  // Mobilnummer der alten Website (0173 4661549) bewusst nicht aufgeführt –
  // [KLÄREN: soll die mit auf die neue Seite?] (PRD §2.1)

  email: "maierrolandg60@aol.com",

  oeffnungszeiten: {
    /** Täglich, 364 Tage im Jahr. */
    taeglich: "11:00–21:00 Uhr",
    warmeKueche: "bis 20:30 Uhr",
    tageProJahr: 364,
    // [PLATZHALTER: welcher eine Tag im Jahr ist geschlossen? Vermutlich 24.12.]
    kurzform: "Täglich 11:00–21:00 Uhr",
  },

  softeis: {
    name: "Maier's Softeis",
    saison: "März bis September",
    zeiten: "täglich 12:00–20:00 Uhr",
  },

  mitnahme: "Alle Speisen und Getränke auch zum Mitnehmen.",
  parken: "Kostenlose Parkplätze direkt am Laden.",

  /** Ausgehender Maps-Link – NIE als iframe einbetten (PRD §10). */
  routeUrl:
    "https://www.google.com/maps/search/?api=1&query=Grill-Partner+Maier+Langer+Rehm+25+24149+Kiel",

  socials: {
    facebook: "https://www.facebook.com/grillmaier149",
    instagram: "https://www.instagram.com/grillmaier149/",
    // TikTok: [KLÄREN: Handle unbekannt, alte Seite verlinkt ins Leere]
  },

  event: {
    name: "Maier's Eventgastronomie",
    gebiet: "Kiel und ganz Schleswig-Holstein",
  },
} as const;

/** NAP-Zeile (Name, Adresse) – überall identisch formatieren (PRD §9.3). */
export function adresseZeile(): string {
  const { strasse, plz, ort } = betrieb.adresse;
  return `${strasse}, ${plz} ${ort}`;
}
