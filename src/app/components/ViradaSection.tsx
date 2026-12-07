import Reveal from "./RevealWrapper";

const ITENS = [
  {
    num: "01",
    title: "O carro-chefe pode estar drenando seu caixa:",
    text: "sem ficha técnica real da Curva A, o item mais vendido costuma ser o que mais corrói sua margem.",
  },
  {
    num: "02",
    title: "O insumo sobe na nota, mas o preço fica parado:",
    text: "leite, grão especial e chocolate reajustam em silêncio — quando você percebe, o mês já fechou no aperto.",
  },
  {
    num: "03",
    title: "Você não tem tempo para virar analista financeiro:",
    text: "software de prateleira exige horas cadastrando e interpretando gráficos. O balcão não espera.",
  },
];

export default function ViradaSection() {
  return (
    <section id="virada" data-layer="SUPERFÍCIE" aria-labelledby="virada-titulo" className="bg-paper hairline-top">
      <Reveal className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-[120px]">
        <p className="eyebrow text-ink-muted mb-5">A virada</p>
        <h2 id="virada-titulo" className="h2 text-ink mb-10 md:mb-20 max-w-3xl">
          Faturamento alto não é <em>sinônimo de lucro.</em>
        </h2>

        <ol className="list-none p-0 m-0 vline flex flex-col md:grid md:grid-cols-3 md:border-y md:border-hairline">
          {ITENS.map(({ num, title, text }, i) => (
            <li
              key={num}
              className={`py-8 md:py-12 first:pt-2 md:first:pt-12 ${i > 0 ? "border-t border-hairline md:border-t-0 md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
            >
              <span className="font-serif italic text-[2rem] leading-none text-accent block mb-4" aria-hidden="true">
                {num}
              </span>
              <p className="m-0 text-ink-muted">
                <strong className="font-medium text-ink">{title}</strong> {text}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
