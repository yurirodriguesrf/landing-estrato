import Reveal from "./RevealWrapper";
import Cta from "./Cta";

// Vire para true quando o resultado do mês e o ponto de equilíbrio estiverem publicados no sistema.
const PLATINUM_ABERTO = false;

const PLANOS = [
  {
    nome: "Estrato Prime",
    camadas: "Camadas 1 e 2",
    preco: "R$ 1.497",
    resumo: "Para acertar o cardápio.",
    aberto: true,
    origem: "oferta-prime",
    itens: [
      "Ficha e custo de cada item, sem limite",
      "Custos atualizados pelas notas, toda semana",
      "Aviso quando a margem de um item cair",
      "Contagem mensal, previsto x real e perdas",
      "3 ajustes até o dia 5",
      "1 conversa de 30 minutos por mês",
    ],
  },
  {
    nome: "Estrato Platinum",
    camadas: "Camadas 1 a 4",
    preco: "R$ 2.497",
    resumo: "Para dirigir o negócio. Tudo do Prime, mais:",
    aberto: PLATINUM_ABERTO,
    origem: "oferta-platinum",
    itens: [
      "Resultado do mês e despesas",
      "Quanto a loja precisa vender para se pagar",
      "Metas do mês",
      "Plano de ação: responsável, prazo, feito e efeito",
      "Cardápio revisto a cada 3 meses",
      "Até 1 simulação de preços por mês",
      "2 conversas de 30 minutos por mês",
      "Painel de 1 página",
    ],
  },
];

export default function OfertaSection() {
  return (
    <section
      id="planos"
      data-layer="PLANOS"
      aria-labelledby="planos-titulo"
      className="bg-surface hairline-top"
    >
      <div className="arch-shell py-24 md:py-[140px]">
        <Reveal className="mb-12 md:mb-16">
          <p className="eyebrow text-accent mb-4">Planos</p>
          <h2 id="planos-titulo" className="h2-lg text-ink mb-5">
            Dois planos. A diferença é até onde a gente desce.
          </h2>
          <p className="m-0 max-w-2xl text-ink-muted">
            No <strong className="font-medium text-ink">Prime</strong>, você sabe quanto sobra em cada item e toca os
            ajustes. No <strong className="font-medium text-ink">Platinum</strong>, sabe quanto sobra no mês e tem cada
            ação cobrada a cada 15 dias.
          </p>
        </Reveal>

        <Reveal className="grid md:grid-cols-2 gap-6 mb-8">
          {PLANOS.map((p) => (
            <article key={p.nome} className="border border-hairline rounded-[2px] bg-paper p-6 sm:p-10 flex flex-col gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-3">
                  {p.camadas}
                  {!p.aberto && <span className="ml-3 text-accent">Em breve</span>}
                </p>
                <h3 className="font-serif text-3xl text-ink m-0">{p.nome}</h3>
                <p className="mt-3 mb-0 text-ink">
                  a partir de <span className="font-mono text-xl font-medium text-accent tnum">{p.preco}</span>/mês
                </p>
              </div>
              <div className="flex-1">
                <p className="m-0 mb-4 font-medium text-ink">{p.resumo}</p>
                <ul className="list-none p-0 m-0 flex flex-col">
                  {p.itens.map((item) => (
                    <li key={item} className="py-2.5 border-t border-hairline text-[0.95rem] text-ink-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Cta accent origem={p.aberto ? p.origem : `${p.origem}-espera`}>
                  {p.aberto ? "Quero meu Raio-X de Margem" : "Quero saber quando abrir"}
                </Cta>
              </div>
            </article>
          ))}
        </Reveal>

        <Reveal className="flex flex-col gap-3 text-[0.95rem] leading-relaxed text-ink-muted">
          <p className="m-0">
            Valores para uma loja. Loja adicional sob proposta. Não inclui contabilidade, impostos, pagamentos, acesso a
            banco, compras em seu nome nem visitas.
          </p>
          <p className="m-0">
            <strong className="font-medium text-ink">Para quem:</strong> cafeterias, bistrôs, padarias artesanais e
            confeitarias com loja física e faturamento a partir de R$ 60 mil por mês.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
