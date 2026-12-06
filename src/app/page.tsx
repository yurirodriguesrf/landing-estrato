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
import Cta from "./components/Cta";
import PausaFoto from "./components/PausaFoto";

function CtaFinal() {
  return (
    <>
      <PausaFoto
        src="/images/pausa-ficha.webp"
        alt="Mãos pesando grãos de café em uma balança de precisão, ao lado de uma ficha técnica manuscrita"
        aspect="4 / 3"
        aspectDesktop="21 / 9"
      />
      <section aria-labelledby="cta-titulo" className="bg-surface">
        <Reveal className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <h2 id="cta-titulo" className="text-ink mb-6 max-w-3xl">
            Construa a base. Controle o resultado. <em>Cresça com estratégia.</em>
          </h2>
          <p className="text-ink-muted mb-10 measure">
            Você cuida do balcão. A equipe Método Estrato cuida da margem. Sem planilha, sem fim de mês surpresa.
          </p>
          <Cta />
          <p className="mt-4 text-sm text-ink-muted">Conversa rápida no WhatsApp. Proposta somente após diagnóstico.</p>
        </Reveal>
      </section>
    </>
  );
}

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="conteudo">
        <HeroSection />
        <DivisaoTrabalho />
        <PausaFoto
          src="/images/pausa-padaria.webp"
          alt="Salão de uma padaria e cafeteria artesanal, com prateleiras de pães e clientes às mesas"
        />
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
