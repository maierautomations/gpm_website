import { Container } from "@/components/Container";
import { KaroKante } from "@/components/KaroKante";
import { OeffnungszeitenBox } from "@/components/OeffnungszeitenBox";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { betrieb } from "@/lib/betrieb";

/**
 * VORLÄUFIGE Startseite – die echte Startseite nach PRD §6.1
 * entsteht in Phase 2. Hier nur das Nötigste, damit `/` nicht 404 wirft.
 */
export default function Startseite() {
  return (
    <>
      <Container className="py-14">
        <SectionEyebrow>
          Imbiss · Kiel-Dietrichsdorf · seit {betrieb.gegruendet}
        </SectionEyebrow>
        <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-wide md:text-5xl">
          {betrieb.slogan}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">
          Die neue Website entsteht gerade. Was jetzt schon stimmt: Wir haben
          täglich {betrieb.oeffnungszeiten.taeglich} für dich auf – warme Küche{" "}
          {betrieb.oeffnungszeiten.warmeKueche}.
        </p>
      </Container>
      <KaroKante />
      <Container className="py-10">
        <OeffnungszeitenBox />
      </Container>
    </>
  );
}
