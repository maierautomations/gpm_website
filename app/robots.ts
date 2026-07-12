import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** robots.txt nach PRD §8.4 – /styleguide ist intern (Phase 6/7 entfernen). */

// Statischer Export (PRD §8.1): robots.txt wird beim Build erzeugt.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/styleguide",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
