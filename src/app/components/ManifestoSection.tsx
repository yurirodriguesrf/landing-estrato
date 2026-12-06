import Reveal from "./RevealWrapper";

export default function ManifestoSection() {
  return (
    <section id="manifesto" data-layer="EMBASAMENTO" aria-labelledby="manifesto-titulo" className="bg-paper hairline-top">
      <Reveal className="max-w-6xl mx-auto px-5 md:px-8 py-24 md:py-40">
        <p id="manifesto-titulo" className="eyebrow text-ink-muted mb-8">Por que Estrato</p>
        <blockquote className="m-0 font-serif text-[clamp(1.75rem,6.8vw,3.25rem)] leading-[1.15] tracking-[-0.015em] text-ink md:max-w-[24ch] lg:max-w-[26ch]">
          &ldquo;Estrato vem do solo: camadas que se firmam ao longo do tempo, cada uma sustentando a próxima. Um negócio lucrativo nasce do mesmo jeito — <em className="text-accent">do balcão ao caixa, sem atalhos.</em>&rdquo;
        </blockquote>
        <p className="measure text-ink-muted mt-10 mb-0">
          O Método Estrato não substitui o seu feeling de anfitrião e artesão. Ele entrega o que o feeling sozinho não consegue ver: a matemática real da sua margem.
        </p>
      </Reveal>
    </section>
  );
}
