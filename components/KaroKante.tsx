import { useId } from "react";

/**
 * Rot-weiße Schachbrett-Leiste – das Markenzeichen von der gedruckten
 * Karte (PRD §5.4). 2 versetzte Reihen, ca. 12 px hoch.
 * Sparsam einsetzen: Hero-Unterkante, Footer-Oberkante, Speisekarten-Köpfe.
 */
export function KaroKante({ className = "" }: { className?: string }) {
  const patternId = useId();
  return (
    <div aria-hidden="true" className={className}>
      <svg className="block h-3 w-full" role="presentation">
        <defs>
          <pattern
            id={patternId}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <rect width="12" height="12" className="fill-white" />
            <rect width="6" height="6" className="fill-maier-rot" />
            <rect x="6" y="6" width="6" height="6" className="fill-maier-rot" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
