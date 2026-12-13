import Reveal from "./RevealWrapper";

const ITENS = [
  {
    num: "01",
    coord: "VAZAMENTO INVISÍVEL",
    title: "O carro-chefe pode estar drenando o caixa",
    text: "Sem ficha técnica real da Curva A — contando perda de moagem, evaporação, quebra de forno e taxas — o produto que mais sai costuma ser o que mais corrói sua margem.",
  },
  {
    num: "02",
    coord: "INFLAÇÃO SILENCIOSA",
    title: "O insumo sobe na nota, o cardápio fica parado",
    text: "Leite, café especial, manteiga e chocolate reajustam toda semana. Quando você percebe a diferença só no saldo bancário, o mês inteiro já fechou no aperto.",
  },
  {
    num: "03",
    coord: "ARMADILHA DO SOFTWARE",
    title: "O balcão não espera você virar analista",
    text: "Sistemas de prateleira entregam um login vazio e dezenas de gráficos para você cadastrar e interpretar sozinho depois do expediente. Resultado: a planilha morre na segunda semana.",
  },
];

export default function ViradaSection() {
  return (
    <section
      id="virada"
      data-layer="SUPERFÍCIE"
      aria-labelledby="virada-titulo"
      className="bg-paper hairline-top"
    >
      <div className="arch-shell py-20 md:py-[128px]">
        <Reveal className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 md:mb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent mb-4">01 · O diagnóstico real</p>
            <h2 id="virada-titulo" className="h2 text-ink m-0">
              Casa cheia não garante caixa no fim do mês.
            </h2>
          </div>
          <p className="lg:col-span-5 text-ink-muted m-0">
            Na gastronomia artesanal, a margem se decide no grama e no mililitro. Quando ninguém vigia a engenharia por trás da vitrine, o movimento vira cansaço — não patrimônio.
          </p>
        </Reveal>

        <ol className="list-none p-0 m-0 vline flex flex-col md:grid md:grid-cols-3 md:border-y md:border-hairline">
          {ITENS.map(({ num, coord, title, text }, i) => (
            <Reveal
              as="li"
              key={num}
              delayMs={i * 90}
              className={`py-8 md:py-12 first:pt-2 md:first:pt-12 flex flex-col justify-between gap-6 ${
                i > 0
                  ? "border-t border-hairline md:border-t-0 md:border-l md:pl-9"
                  : ""
              } ${i < 2 ? "md:pr-9" : ""}`}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className="font-serif text-3xl leading-none text-accent"
                  aria-hidden="true"
                >
                  {num}
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-subtle">
                  {coord}
                </span>
              </div>
              <div>
                <h3 className="font-serif text-xl md:text-[1.35rem] leading-snug text-ink mb-3">
                  {title}
                </h3>
                <p className="m-0 text-[0.95rem] leading-relaxed text-ink-muted">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
