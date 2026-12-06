import Image from "next/image";
import { WHATSAPP_DIAGNOSTICO_URL } from "./contato";

export default function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-titulo" className="bg-paper">
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-16 md:pt-20 md:pb-24 grid md:grid-cols-12 gap-10 md:gap-12 items-center">
        <div className="md:col-span-7">
          <p className="eyebrow text-ink-muted mb-6">
            Controladoria de Margem <span aria-hidden="true">•</span> Cafeterias e confeitarias
          </p>
          <h1 id="hero-titulo" className="text-ink mb-6">
            Sem achismo. Sem <em className="text-terracota">feeling.</em>
            <br />
            Descubra pra onde vai seu lucro.
          </h1>
          <p className="measure text-ink-muted mb-8">
            A equipe Método Estrato monta as fichas técnicas dos seus produtos mais vendidos, acompanha o seu CMV e entrega todo mês um laudo mostrando onde a margem está vazando e o que ajustar. Você só fecha o caixa do dia.
          </p>
          <a
            href={WHATSAPP_DIAGNOSTICO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full sm:w-auto"
          >
            Quero um diagnóstico
          </a>
          <p className="mt-4 text-sm text-ink-muted">
            Conversa rápida no WhatsApp. Proposta somente após diagnóstico.
          </p>
        </div>

        <div className="md:col-span-5">
          <div className="relative w-full overflow-hidden rounded-lg bg-surface" style={{ aspectRatio: "4 / 5" }}>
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
