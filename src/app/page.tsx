import Navbar from "./components/Navbar";
import DepthGauge from "./components/DepthGauge";
import HeroSection from "./components/HeroSection";
import ViradaSection from "./components/ViradaSection";
import CamadasSection from "./components/CamadasSection";
import ComoFuncionaSection from "./components/ComoFuncionaSection";
import EstelaSection from "./components/EstelaSection";
import OfertaSection from "./components/OfertaSection";
import ManifestoSection from "./components/ManifestoSection";
import FaqAccordion from "./components/FaqAccordion";
import Reveal from "./components/RevealWrapper";
import Cta from "./components/Cta";
import FooterWithModals from "./components/FooterWithModals";
import StickyCtaMobile from "./components/StickyCtaMobile";
import RaioXModal from "./components/RaioXModal";

function Fechamento() {
  return (
    <section
      id="fechamento"
      data-layer="RAIO-X"
      data-theme="dark"
      aria-labelledby="fechamento-titulo"
      className="bg-obsidian text-on-dark on-dark"
    >
      <div className="arch-shell py-28 md:py-[168px]">
        <Reveal className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h2
              id="fechamento-titulo"
              className="text-[clamp(2.35rem,5.2vw,4.35rem)] leading-[1.02] tracking-[-0.025em] mb-5 max-w-3xl"
            >
              Descubra os pontos cegos da sua margem.
            </h2>
            <p className="text-on-dark-muted text-lg m-0 max-w-xl">
              Em 20 minutos, você vê quanto sobra em 3 itens do seu cardápio, depois dos insumos.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-start">
            <Cta dark origem="fechamento">
              Quero meu Raio-X de Margem
            </Cta>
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
        <ComoFuncionaSection />
        <EstelaSection />
        <OfertaSection />
        <ManifestoSection />
        <FaqAccordion />
        <Fechamento />
      </main>
      <FooterWithModals />
      <StickyCtaMobile />
      <RaioXModal />
    </>
  );
}
