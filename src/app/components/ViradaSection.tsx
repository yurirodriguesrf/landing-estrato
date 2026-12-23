import Reveal from "./RevealWrapper";

const ITENS = [
  {
    num: "01",
    text: "O leite subiu, e o preço do latte continua o mesmo.",
  },
  {
    num: "02",
    text: "O item que mais vende pode ser o que menos deixa dinheiro.",
  },
  {
    num: "03",
    text: "O contador entrega números fiscais, semanas depois do mês fechado.",
  },
  {
    num: "04",
    text: "A planilha de custos existe, mas ninguém atualiza.",
  },
];

export default function ViradaSection() {
  return (
    <section
      id="problema"
      data-layer="O PROBLEMA"
      aria-labelledby="problema-titulo"
      className="bg-paper hairline-top"
    >
      <div className="arch-shell py-20 md:py-[128px]">
        <Reveal className="mb-12 md:mb-20">
          <p className="eyebrow text-accent mb-4">O problema</p>
          <h2 id="problema-titulo" className="h2 text-ink m-0">
            O faturamento é só a superfície.
          </h2>
        </Reveal>

        <ol className="list-none p-0 m-0 vline flex flex-col md:grid md:grid-cols-2 lg:grid-cols-4 md:border-y md:border-hairline">
          {ITENS.map(({ num, text }, i) => (
            <Reveal
              as="li"
              key={num}
              delayMs={i * 80}
              className={`py-8 md:py-11 first:pt-2 md:first:pt-11 flex flex-col justify-between gap-6 ${
                i > 0 ? "border-t border-hairline" : ""
              } ${i >= 2 ? "md:border-t md:border-hairline lg:border-t-0" : "md:border-t-0"} ${
                i % 2 === 1 ? "md:border-l md:pl-8" : ""
              } ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i < 3 ? "lg:pr-8" : ""}`}
            >
              <span
                className="font-serif text-3xl leading-none text-accent"
                aria-hidden="true"
              >
                {num}
              </span>
              <p className="m-0 text-base md:text-[1.0625rem] leading-relaxed text-ink">
                {text}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
