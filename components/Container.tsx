import type { ReactNode } from "react";

/** Einheitliche Inhaltsbreite + Seitenränder (mobile first, PRD §5). */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-5xl px-4 md:px-6 ${className}`}>
      {children}
    </div>
  );
}
