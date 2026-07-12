/**
 * Sichtbarer [PLATZHALTER: …]-Hinweis (PRD §6): bleibt im Layout stehen,
 * bis Dominik ihn füllt. Im Dev-Modus gelb (senf) hervorgehoben,
 * im Build unauffällig grau.
 */
export function Platzhalter({ children }: { children: string }) {
  const auffaellig = process.env.NODE_ENV === "development";
  return (
    <mark
      className={
        auffaellig
          ? "bg-senf/25 px-1 text-ink"
          : "bg-transparent text-ink-mute"
      }
    >
      [PLATZHALTER: {children}]
    </mark>
  );
}
