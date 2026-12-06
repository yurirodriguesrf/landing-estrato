import Navbar from "./components/Navbar";
import DepthGauge from "./components/DepthGauge";
import HeroSection from "./components/HeroSection";
import ViradaSection from "./components/ViradaSection";
import CamadasSection from "./components/CamadasSection";
import ManifestoSection from "./components/ManifestoSection";
import EstelaSection from "./components/EstelaSection";
import SegmentosSection from "./components/SegmentosSection";
import OfertaSection from "./components/OfertaSection";
import FaqAccordion from "./components/FaqAccordion";
import Reveal from "./components/RevealWrapper";
import Cta from "./components/Cta";
import FooterWithModals from "./components/FooterWithModals";
import StickyCtaMobile from "./components/StickyCtaMobile";

function Fechamento() {
  return (
    <section
      id="fechamento"
      data-layer="FUNDAÇÃO"
      aria-labelledby="fechamento-titulo"
      className="bg-obsidian text-on-dark on-dark"
    >
      <Reveal className="max-w-6xl mx-auto px-5 md:px-8 py-24 md:py-[160px]">
        <h2 id="fechamento-titulo" className="text-[clamp(2.25rem,9vw,4rem)] leading-[1.04] tracking-[-0.02em] mb-10 max-w-3xl">
          Construa a base. <em>Proteja o lucro.</em> Cresça com certeza.
        </h2>
        <Cta dark>Agendar diagnóstico no WhatsApp</Cta>
        <p className="mt-4 text-xs text-on-dark-muted">Conversa direta no WhatsApp · Proposta sob medida após diagnóstico</p>
      </Reveal>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <Navbar />
      <DepthGauge />
      <main id="conteudo">
        <HeroSection />
        <ViradaSection />
        <CamadasSection />
        <ManifestoSection />
        <EstelaSection />
        <SegmentosSection />
        <OfertaSection />
        <FaqAccordion />
        <Fechamento />
      </main>
      <FooterWithModals />
      <StickyCtaMobile />
    </>
  );
}
