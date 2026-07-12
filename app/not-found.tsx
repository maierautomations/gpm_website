import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { SectionEyebrow } from "@/components/SectionEyebrow";

export const metadata: Metadata = {
  title: "Seite nicht gefunden – Grill-Partner Maier",
  robots: { index: false },
  // Sonst erbt die Seite das Canonical der Startseite aus dem Layout.
  alternates: { canonical: null },
};

/** 404 nach PRD §6.8. */
export default function NotFound() {
  return (
    <Container className="py-20 text-center">
      <SectionEyebrow>404</SectionEyebrow>
      <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-wide md:text-5xl">
        Diese Seite ist leider aus.
      </h1>
      <p className="mt-4 text-lg text-ink-soft">Aber die Fritteuse läuft.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href="/">Zur Startseite</Button>
        <Button href="/speisekarte" variante="sekundaer">
          Zur Speisekarte
        </Button>
      </div>
    </Container>
  );
}
