import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** Sitemap nach PRD §8.4 – /styleguide ist intern und bleibt draußen. */

// Statischer Export (PRD §8.1): Sitemap wird beim Build erzeugt.
export const dynamic = "force-static";

const seiten = [
  "/",
  "/speisekarte",
  "/angebote",
  "/ueber-uns",
  "/events",
  "/kontakt",
  "/impressum",
  "/datenschutz",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return seiten.map((pfad) => ({
    url: `${SITE_URL}${pfad === "/" ? "" : pfad}`,
  }));
}
