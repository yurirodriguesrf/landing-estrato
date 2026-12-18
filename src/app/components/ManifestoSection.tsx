import Reveal from "./RevealWrapper";

export default function ManifestoSection() {
  return (
    <section
      id="garantia"
      data-layer="GARANTIA"
      aria-labelledby="garantia-titulo"
      className="relative overflow-hidden bg-paper hairline-top"
    >
      <div className="arch-shell py-24 md:py-36">
        <Reveal className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <h2 id="garantia-titulo" className="eyebrow text-accent m-0">
              Garantia
            </h2>
          </div>

          <div className="lg:col-span-9">
            <p className="m-0 font-serif text-[clamp(1.65rem,3.6vw,2.75rem)] leading-[1.2] tracking-[-0.018em] text-ink max-w-[32ch]">
              Se ao fim do primeiro mês você não souber o custo real dos seus 20 principais itens e onde estão os pontos cegos da sua margem, você não paga a primeira mensalidade.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
