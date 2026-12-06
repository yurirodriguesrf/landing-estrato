import Reveal from "./RevealWrapper";

const EQUIPE = [
  "Fichas técnicas dos produtos mais vendidos (Curva A)",
  "Acompanhamento contínuo do CMV por produto",
  "Alertas automáticos de variação de custo",
  "Laudo mensal de margem, com o que ajustar",
];

export default function DivisaoTrabalho() {
  return (
    <section id="divisao" aria-labelledby="divisao-titulo" className="bg-paper hairline-top">
      <Reveal className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <p className="eyebrow text-ink-muted mb-4">Divisão de trabalho</p>
        <h2 id="divisao-titulo" className="text-ink mb-5 max-w-3xl">
          Você cuida do balcão. A equipe cuida da <em>margem.</em>
        </h2>
        <p className="measure text-ink-muted mb-12 md:mb-16">
          Sem o custo real de cada produto, o cappuccino mais vendido pode ser o que mais te prejudica, e o impacto de cada reajuste de insumo só aparece no caixa do fim do mês.
        </p>

        <div className="grid md:grid-cols-[1.4fr_1fr]">
          <div className="pb-10 md:pb-0 md:pr-12">
            <p className="eyebrow text-terracota mb-5">O que fica com a equipe Método Estrato</p>
            <ul className="flex flex-col">
              {EQUIPE.map((item) => (
                <li key={item} className="hairline-top py-4 text-ink first:border-t-0 md:first:border-t">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Corte vertical mineral: linha de 1px que guia a leitura */}
          <div className="hairline-top md:border-t-0 md:border-l md:border-hairline pt-10 md:pt-0 md:pl-12">
            <p className="eyebrow text-terracota mb-5">A sua única rotina</p>
            <p className="font-serif text-2xl leading-snug text-ink mb-3">Fechamento diário do caixa.</p>
            <p className="text-ink-muted">
              Faturamento e formas de pagamento, em cerca de 3 minutos por dia. É a única tarefa que fica com você.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
