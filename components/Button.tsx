import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variante?: "primaer" | "sekundaer";
  /** Externe Links (z. B. Google-Maps-Route) in neuem Tab öffnen. */
  extern?: boolean;
  className?: string;
};

// Touch-Ziele ≥ 44 px (PRD §8.5) → min-h-11 = 44 px.
const basis =
  "inline-flex min-h-11 items-center justify-center gap-2 px-6 py-2.5 font-display text-lg font-semibold uppercase tracking-wide transition-colors";

const varianten = {
  primaer: "bg-maier-rot text-cream hover:bg-maier-rot-dunkel",
  sekundaer:
    "border-2 border-maier-rot text-maier-rot hover:bg-maier-rot-hell",
};

/**
 * Button als Link (die Seite ist statisch – alle „Buttons" navigieren).
 * Primär = rote Fläche, Sekundär = roter Rahmen.
 */
export function Button({
  href,
  children,
  variante = "primaer",
  extern = false,
  className = "",
}: ButtonProps) {
  const klassen = `${basis} ${varianten[variante]} ${className}`;
  if (extern) {
    return (
      <a href={href} className={klassen} rel="noopener" target="_blank">
        {children}
      </a>
    );
  }
  // tel:/mailto: funktionieren auch über Link nicht – normale <a> nutzen.
  if (href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={klassen}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={klassen}>
      {children}
    </Link>
  );
}
