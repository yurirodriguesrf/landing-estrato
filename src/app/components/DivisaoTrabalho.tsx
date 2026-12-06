import Reveal from "./RevealWrapper";

const EQUIPE = [
  "Fichas técnicas dos produtos mais vendidos (Curva A)",
  "Acompanhamento contínuo do CMV por produto",
  "Alertas automáticos de variação de custo",
  "Laudo mensal de margem, com o que ajustar",
];

export default function DivisaoTrabalho() {
  return (
    <section id="divisao" aria-labelledby="divisao-titulo" className="bg-paper">
      <Reveal className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="vline">
          <p className="eyebrow vtick text-ink-muted mb-5">Divisão de trabalho</p>
          <h2 id="divisao-titulo" className="text-ink mb-6 max-w-3xl">
            Você cuida do balcão. A equipe cuida da <em>margem.</em>
          </h2>
          <p className="measure text-ink-muted mb-14 md:mb-16">
            Sem o custo real de cada produto, o cappuccino mais vendido pode ser o que mais te prejudica, e o impacto de cada reajuste de insumo só aparece no caixa do fim do mês.
          </p>

          <div className="grid md:grid-cols-[1.4fr_1fr]">
            <div className="pb-12 md:pb-0 md:pr-12">
              <p className="eyebrow vtick text-terracota mb-5">O que fica com a equipe Método Estrato</p>
              <ul className="flex flex-col">
                {EQUIPE.map((item) => (
                  <li key={item} className="hairline-top py-4 text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:border-l md:border-hairline md:pl-12">
              <p className="eyebrow vtick md:before:hidden text-terracota mb-5">A sua única rotina</p>
              <p className="font-serif text-3xl leading-tight text-ink mb-4">Fechamento diário do caixa.</p>
              <p className="text-ink-muted">
                Faturamento e formas de pagamento, em cerca de 3 minutos por dia. É a única tarefa que fica com você.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
