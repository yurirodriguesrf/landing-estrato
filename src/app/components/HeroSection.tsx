import Image from "next/image";
import Cta from "./Cta";

export default function HeroSection() {
  return (
    <section id="hero" data-layer="SUPERFÍCIE" aria-labelledby="hero-titulo" className="bg-paper">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-20 md:pt-32 pb-0 md:pb-28 grid md:grid-cols-12 gap-7 md:gap-14 md:items-end">
        <div className="md:col-span-7">
          <p className="eyebrow text-ink-muted mb-3 md:mb-6">
            Arquitetura de Lucro <span aria-hidden="true">•</span> Cafeterias e confeitarias
          </p>
          <h1 id="hero-titulo" className="h1 text-ink mb-4 md:mb-7">
            Sua casa lota. O lucro <em className="text-accent">não pode desaparecer</em> no caminho.
          </h1>
          <p className="measure text-ink-muted mb-6 md:mb-9 md:text-lg">
            A equipe Método Estrato constrói suas fichas técnicas, monitora seu CMV real e entrega a decisão pronta todo mês. Você cuida do balcão e só fecha o dia em 3 minutos.
          </p>
          <Cta />
          <p className="mt-3 text-xs text-ink-muted">
            Conversa direta no WhatsApp · Proposta sob medida após diagnóstico
          </p>
          <p className="hidden md:block eyebrow text-ink-muted mt-8 mb-0" aria-hidden="true">
            Role para explorar ↓
          </p>
        </div>

        {/* Mobile: sangria total (−20px de cada lado, sem cantos). Desktop: coluna editorial. */}
        <div className="md:col-span-5 -mx-5 md:mx-0">
          <div className="relative w-full overflow-hidden bg-surface aspect-[4/3] md:aspect-[4/5]">
            <Image
              src="/images/hero-balcao.webp"
              alt="Barista de avental trabalhando no balcão de uma cafeteria, com vitrine de pães e doces ao fundo"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              className="absolute left-0 right-0 bottom-0 md:left-5 md:right-5 md:bottom-5 p-4 border-l-2 text-on-dark"
              style={{
                background: "rgba(22, 21, 20, 0.86)",
                backdropFilter: "blur(8px)",
                borderLeftColor: "var(--accent-dark-bg)",
              }}
            >
              <p className="font-mono text-[11px] leading-snug text-on-dark-muted mb-1 tracking-[0.06em]">
                ESTELA · EXEMPLO ILUSTRATIVO
              </p>
              <p className="font-mono text-[11px] leading-snug m-0">
                &ldquo;Cappuccino 200ml: CMV 2,8pp acima da meta. Reajuste de R$ 0,40 protege a margem.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
