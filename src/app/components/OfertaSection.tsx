import Reveal from "./RevealWrapper";
import Cta from "./Cta";

const TABELA_OFERTA = [
  {
    etapa: "Raio-X de Margem",
    valor: "Gratuito",
    quando: "Antes de contratar. 20 minutos, 3 itens do seu cardápio",
  },
  {
    etapa: "Implantação",
    valor: "R$ 1.497",
    quando: "Mês 1. Mapeamento dos 20 itens que mais vendem",
  },
  {
    etapa: "Acompanhamento mensal",
    valor: "R$ 897/mês",
    quando: "A partir do mês 2",
  },
  {
    etapa: "Unidade adicional",
    valor: "R$ 597/mês",
    quando: "Mesma marca e mesmo cardápio",
  },
];

export default function OfertaSection() {
  return (
    <section
      id="contratacao"
      data-layer="OFERTA"
      aria-labelledby="oferta-titulo"
      className="bg-surface hairline-top"
    >
      <div className="arch-shell py-24 md:py-[140px]">
        <Reveal className="mb-12 md:mb-16">
          <p className="eyebrow text-accent mb-4">Oferta e preço</p>
          <h2 id="oferta-titulo" className="h2-lg text-ink m-0">
            Como contratar
          </h2>
        </Reveal>

        <Reveal className="border border-hairline rounded-[2px] bg-paper overflow-hidden mb-10">
          {/* Desktop: tabela */}
          <div className="hidden md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline bg-surface/60">
                  <th className="py-4 px-7 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted w-[30%]">
                    Etapa
                  </th>
                  <th className="py-4 px-7 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted w-[22%] border-l border-hairline">
                    Valor
                  </th>
                  <th className="py-4 px-7 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted w-[48%] border-l border-hairline">
                    Quando
                  </th>
                </tr>
              </thead>
              <tbody>
                {TABELA_OFERTA.map(({ etapa, valor, quando }) => (
                  <tr key={etapa} className="border-t border-hairline first:border-t-0">
                    <td className="py-5 px-7 font-serif text-xl text-ink">
                      {etapa}
                    </td>
                    <td className="py-5 px-7 font-mono text-sm font-medium text-accent tnum border-l border-hairline">
                      {valor}
                    </td>
                    <td className="py-5 px-7 text-[0.95rem] text-ink-muted border-l border-hairline">
                      {quando}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: lista empilhada */}
          <div className="md:hidden flex flex-col">
            {TABELA_OFERTA.map(({ etapa, valor, quando }, i) => (
              <div
                key={etapa}
                className={`p-5 ${i > 0 ? "border-t border-hairline" : ""}`}
              >
                <div className="flex items-baseline justify-between gap-4 mb-1.5">
                  <h3 className="font-serif text-xl text-ink m-0">{etapa}</h3>
                  <span className="font-mono text-sm font-medium text-accent tnum shrink-0">
                    {valor}
                  </span>
                </div>
                <p className="m-0 text-sm text-ink-muted">{quando}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="border border-hairline rounded-[2px] bg-paper p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4 text-[0.95rem] leading-relaxed">
            <p className="m-0 text-ink">
              <strong className="font-medium">Incluso:</strong> recebimento das notas pelo WhatsApp, atualização dos custos, alerta de margem, fechamento até o dia 5 com 3 ajustes e uma conversa de 30 minutos por mês.
            </p>
            <p className="m-0 text-ink-muted pt-4 border-t border-hairline">
              <strong className="font-medium text-ink">Não incluso:</strong> pagamento de contas, movimentação bancária, emissão de notas e contabilidade fiscal.
            </p>
            <p className="m-0 text-ink-muted pt-4 border-t border-hairline">
              <strong className="font-medium text-ink">Para quem:</strong> cafeterias com loja física e faturamento a partir de R$ 30 mil por mês.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Cta accent origem="oferta">
              Quero meu Raio-X de Margem
            </Cta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
