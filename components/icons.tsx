/**
 * Eigene kleine SVG-Icons (PRD §8.1: keine Icon-Bibliotheken).
 * Alle Icons erben die Farbe via currentColor und sind dekorativ
 * (aria-hidden) – Text steht immer daneben oder als sr-only.
 */
type IconProps = {
  className?: string;
};

export function DaumenIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 10h3v10H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Zm5 10V10l3.4-6.8A1.5 1.5 0 0 1 15.9 4l.1.6-.9 4.4H20a2 2 0 0 1 2 2.4l-1.4 6.6a2.5 2.5 0 0 1-2.4 2H9Z" />
    </svg>
  );
}

export function TelefonIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.6 3.3 8.9 5.6a1.5 1.5 0 0 1 .2 1.9L8 9.2a12.6 12.6 0 0 0 6.8 6.8l1.7-1.1a1.5 1.5 0 0 1 1.9.2l2.3 2.3a1.5 1.5 0 0 1 0 2.1l-1.3 1.3c-.8.8-2 1.1-3.1.7-6-2.2-10.8-7-13-13-.4-1.1-.1-2.3.7-3.1l1.3-1.3a1.5 1.5 0 0 1 2.1 0Z" />
    </svg>
  );
}

export function ChiliIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.5 4.5c.3-1 1.2-1.7 2.2-1.5-.2 1-.9 1.8-1.8 2.1.9.5 1.6 1.4 1.6 2.6 0 6.1-5.4 11.8-11.9 13.2-1.5.3-2.5-.4-2.6-1.3 5.4-1.2 9.9-5.4 11.3-10.6.3-1.2.2-2.4-.3-3.4-.1-.4 1.2-.8 1.5-1.1Z" />
    </svg>
  );
}

export function SternIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2l-6.1 3.4 1.4-6.8L2.2 9.1l6.9-.8L12 2Z" />
    </svg>
  );
}

export function UhrIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2a7 7 0 0 1 7 7c0 4.2-4.4 9.9-6.2 12.1a1 1 0 0 1-1.6 0C9.4 18.9 5 13.2 5 9a7 7 0 0 1 7-7Zm0 4.5A2.5 2.5 0 1 0 12 11.5 2.5 2.5 0 0 0 12 6.5Z" />
    </svg>
  );
}

export function RouteIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="m12 2 9.3 9.3a1 1 0 0 1 0 1.4L12 22l-9.3-9.3a1 1 0 0 1 0-1.4L12 2Zm1 6-1.4 1.4 1.6 1.6H9a1 1 0 0 0-1 1V15h2v-2h3.2l-1.6 1.6L13 16l4-4-4-4Z" />
    </svg>
  );
}

export function MenueIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function SchliessenIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.2-1.5 1.5-1.5h1.4V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7h2.8Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}
