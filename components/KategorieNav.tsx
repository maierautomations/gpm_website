"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sticky Kategorie-Navigation der Speisekarte (PRD §6.2): horizontale
 * Chips mit Anker-Links, klebt beim Scrollen oben. Ein IntersectionObserver
 * markiert die gerade sichtbare Kategorie und hält ihren Chip in der
 * Leiste im Blick – wichtig auf dem Handy bei 60+ Gerichten.
 */

export type NavEintrag = { id: string; name: string };

export function KategorieNav({ eintraege }: { eintraege: NavEintrag[] }) {
  const [aktiv, setAktiv] = useState<string>(eintraege[0]?.id ?? "");
  const listeRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sichtbar = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) sichtbar.add(entry.target.id);
          else sichtbar.delete(entry.target.id);
        }
        // Aktiv = die oberste gerade sichtbare Kategorie (Dokument-Reihenfolge)
        const oberste = eintraege.find((e) => sichtbar.has(e.id));
        if (oberste) setAktiv(oberste.id);
      },
      // Beobachtungsfenster: oberes Drittel des Viewports (unter der Leiste)
      { rootMargin: "-15% 0px -65% 0px" },
    );
    for (const { id } of eintraege) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [eintraege]);

  // Aktiven Chip in der scrollbaren Leiste sichtbar halten
  useEffect(() => {
    const chip = listeRef.current?.querySelector<HTMLElement>(
      `a[href="#${aktiv}"]`,
    );
    chip?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [aktiv]);

  return (
    <nav
      aria-label="Speisekarten-Kategorien"
      className="sticky top-0 z-30 border-b border-cream-deep bg-cream"
    >
      <ul
        ref={listeRef}
        className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-2 [-ms-overflow-style:none] [scrollbar-width:none] md:px-6 [&::-webkit-scrollbar]:hidden"
      >
        {eintraege.map(({ id, name }) => {
          const istAktiv = aktiv === id;
          return (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={istAktiv ? "true" : undefined}
                onClick={() => setAktiv(id)}
                className={`flex min-h-11 items-center whitespace-nowrap border px-3.5 font-display text-lg font-semibold uppercase tracking-wide transition-colors ${
                  istAktiv
                    ? "border-maier-rot bg-maier-rot text-cream"
                    : "border-cream-deep bg-white text-ink hover:text-maier-rot"
                }`}
              >
                {name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
