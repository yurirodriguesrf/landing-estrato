import Navbar from "./components/Navbar";
import DepthGauge from "./components/DepthGauge";
import HeroSection from "./components/HeroSection";
import ViradaSection from "./components/ViradaSection";
import CamadasSection from "./components/CamadasSection";
import ManifestoSection from "./components/ManifestoSection";
import EstelaSection from "./components/EstelaSection";
import SegmentosSection from "./components/SegmentosSection";
import DirecaoSection from "./components/DirecaoSection";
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
      data-layer="BASE"
      data-theme="dark"
      aria-labelledby="fechamento-titulo"
      className="bg-obsidian text-on-dark on-dark"
    >
      <div className="arch-shell py-28 md:py-[168px]">
        <Reveal className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-accent-dark mb-5">
              09 · Rocha firme · Próximo passo
            </p>
            <h2
              id="fechamento-titulo"
              className="text-[clamp(2.35rem,5.2vw,4.35rem)] leading-[1.02] tracking-[-0.025em] m-0 max-w-3xl"
            >
              Construa a base.{" "}
              <em className="text-accent-dark">Proteja o lucro.</em>{" "}
              Cresça com certeza.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-start">
            <Cta dark origem="fechamento">
              Agendar diagnóstico no WhatsApp
            </Cta>
            <p className="mt-4 text-xs text-on-dark-muted m-0">
              Conversa direta com Yuri Rodrigues e equipe · Proposta sob medida
            </p>
          </div>
        </Reveal>
      </div>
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
        <DirecaoSection />
        <OfertaSection />
        <FaqAccordion />
        <Fechamento />
      </main>
      <FooterWithModals />
      <StickyCtaMobile />
    </>
  );
}
