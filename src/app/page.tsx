import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import DivisaoTrabalho from "./components/DivisaoTrabalho";
import ComoFunciona from "./components/ComoFunciona";
import EstelaSection from "./components/EstelaSection";
import PlanosSection from "./components/PlanosSection";
import FaqAccordion from "./components/FaqAccordion";
import Reveal from "./components/RevealWrapper";
import FooterWithModals from "./components/FooterWithModals";
import StickyCtaMobile from "./components/StickyCtaMobile";
import { WHATSAPP_DIAGNOSTICO_URL } from "./components/contato";

function CtaFinal() {
  return (
    <section aria-labelledby="cta-titulo" className="bg-surface hairline-top">
      <Reveal className="max-w-3xl mx-auto px-6 py-20 md:py-28 text-center">
        <h2 id="cta-titulo" className="text-ink mb-5">
          Construa a base. Controle o resultado. <em>Cresça com estratégia.</em>
        </h2>
        <p className="text-ink-muted mb-8 mx-auto measure">
          Você cuida do balcão. A equipe Método Estrato cuida da margem. Sem planilha, sem fim de mês surpresa.
        </p>
        <a
          href={WHATSAPP_DIAGNOSTICO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary w-full sm:w-auto"
        >
          Quero um diagnóstico
        </a>
        <p className="mt-4 text-sm text-ink-muted">Conversa rápida no WhatsApp. Proposta somente após diagnóstico.</p>
      </Reveal>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="conteudo">
        <HeroSection />
        <DivisaoTrabalho />
        <ComoFunciona />
        <EstelaSection />
        <PlanosSection />
        <FaqAccordion />
        <CtaFinal />
      </main>
      <FooterWithModals />
      <StickyCtaMobile />
    </>
  );
}
