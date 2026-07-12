/**
 * Preisformat der Seite: deutsches Komma + Eurozeichen, z. B. "5,90 €".
 * Eigenes Mini-Modul, damit Client-Komponenten (AngebotsListe) es nutzen
 * können, ohne die komplette speisekarte.json ins Bundle zu ziehen.
 */
export function formatPreis(preis: number): string {
  return `${preis.toFixed(2).replace(".", ",")} €`;
}
