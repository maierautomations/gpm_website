/**
 * Responsives Bild für die vorab optimierten Dateien aus
 * scripts/bilder-optimieren.mjs (public/bilder): AVIF → WebP → JPG,
 * jeweils in den vorhandenen Breiten (next/image ist im statischen
 * Export ohne Optimizer, PRD §8.3).
 */
type BildProps = {
  /** Pfad ohne Breite/Endung, z. B. "/bilder/essen/schwenkgrill-voll" */
  basis: string;
  alt: string;
  /** Vorhandene Breiten der Pipeline-Ausgabe. */
  breiten?: number[];
  /** sizes-Attribut passend zum Layout. */
  sizes?: string;
  className?: string;
  /** true fürs LCP-Bild (Hero): eager laden, hohe Priorität. */
  prioritaet?: boolean;
};

function srcSet(basis: string, endung: string, breiten: number[]): string {
  return breiten.map((b) => `${basis}-${b}.${endung} ${b}w`).join(", ");
}

export function Bild({
  basis,
  alt,
  breiten = [480, 960, 1600],
  sizes = "100vw",
  className = "",
  prioritaet = false,
}: BildProps) {
  const groesste = Math.max(...breiten);
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={srcSet(basis, "avif", breiten)}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={srcSet(basis, "webp", breiten)}
        sizes={sizes}
      />
      <img
        src={`${basis}-${groesste}.jpg`}
        srcSet={srcSet(basis, "jpg", breiten)}
        sizes={sizes}
        alt={alt}
        loading={prioritaet ? "eager" : "lazy"}
        fetchPriority={prioritaet ? "high" : "auto"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
