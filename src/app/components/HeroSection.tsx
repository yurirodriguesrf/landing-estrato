import Image from "next/image";
import Cta from "./Cta";

export default function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-titulo" className="bg-paper">
      <div className="max-w-6xl mx-auto px-6 pt-10 pb-0 md:pt-20 md:pb-24 grid md:grid-cols-12 gap-10 md:gap-12 md:items-center">
        <div className="md:col-span-7">
          <p className="eyebrow text-ink-muted mb-6">
            Controladoria de Margem <span aria-hidden="true">•</span> Cafeterias e confeitarias
          </p>
          <h1 id="hero-titulo" className="text-ink mb-6">
            Sem achismo. Sem <em className="text-terracota">feeling.</em> Descubra pra onde vai seu lucro.
          </h1>
          <p className="measure text-ink-muted mb-8">
            A equipe monta as fichas técnicas, acompanha o CMV e entrega o laudo mensal de margem. Você só fecha o caixa do dia.
          </p>
          <Cta />
          <p className="mt-4 text-sm text-ink-muted">
            Conversa rápida no WhatsApp. Proposta somente após diagnóstico.
          </p>
        </div>

        {/* Mobile: sangria total (sem cantos, sem margens). Desktop: coluna. */}
        <div className="md:col-span-5 -mx-6 md:mx-0 mt-12 md:mt-0">
          <div className="relative w-full overflow-hidden bg-surface" style={{ aspectRatio: "4 / 5" }}>
            <Image
              src="/images/hero-balcao.webp"
              alt="Barista de avental trabalhando no balcão de uma cafeteria, com vitrine de pães e doces ao fundo"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
