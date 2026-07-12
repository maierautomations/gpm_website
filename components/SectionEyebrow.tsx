import type { ReactNode } from "react";

/**
 * Kleine rote Überzeile über Abschnitts-Headlines,
 * z. B. „Imbiss · Kiel-Dietrichsdorf · seit 1968" (PRD §6.1).
 */
export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-display text-base font-semibold uppercase tracking-widest text-maier-rot">
      {children}
    </p>
  );
}
