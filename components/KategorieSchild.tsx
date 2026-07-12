import type { ReactNode } from "react";
import { SternIcon } from "@/components/icons";

/**
 * Kategorie-Überschrift als „Schild": weiße Plakette mit rotem Rahmen
 * und Sternen – angelehnt an die Label der gedruckten Karte (PRD §5.4).
 */
export function KategorieSchild({
  children,
  id,
}: {
  children: ReactNode;
  id?: string;
}) {
  return (
    <div className="inline-block border-2 border-maier-rot bg-white px-1.5 py-1.5">
      <h2
        id={id}
        className="flex items-center gap-3 border border-maier-rot px-5 py-1.5 font-display text-2xl font-bold uppercase tracking-wide text-maier-rot"
      >
        <SternIcon className="h-4 w-4 shrink-0" />
        <span>{children}</span>
        <SternIcon className="h-4 w-4 shrink-0" />
      </h2>
    </div>
  );
}
