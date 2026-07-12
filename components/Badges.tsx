import { ChiliIcon, DaumenIcon } from "@/components/icons";

/**
 * Badges nach PRD §5.4: „Tipp!" (senf, mit Daumen), V (vegetarisch, grün),
 * scharf (chili – bewusst anderes Rot als Maier-Rot).
 */

export function TippBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-senf px-2 py-0.5 font-display text-sm font-semibold uppercase tracking-wide text-ink">
      <DaumenIcon className="h-3.5 w-3.5" />
      Tipp!
    </span>
  );
}

export function VegBadge() {
  return (
    <span
      className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-gruen font-display text-sm font-bold text-white"
      title="Vegetarisch"
    >
      V<span className="sr-only">egetarisch</span>
    </span>
  );
}

export function ScharfBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-chili px-2 py-0.5 font-display text-sm font-semibold uppercase tracking-wide text-white">
      <ChiliIcon className="h-3.5 w-3.5" />
      Scharf
    </span>
  );
}
