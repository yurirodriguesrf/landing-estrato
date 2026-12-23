import Reveal from "./RevealWrapper";

const COMPARATIVO = [
  {
    opcao: "Software de custos",
    entrega: "Uma ferramenta para cadastrar e calcular",
    deixa: "Você alimenta e interpreta sozinho",
    destaque: false,
  },
  {
    opcao: "Contador",
    entrega: "Impostos e números fiscais",
    deixa: "Com o DRE fiscal, semanas depois do mês fechado",
    destaque: false,
  },
  {
    opcao: "BPO financeiro",
    entrega: "Contas a pagar e conciliação",
    deixa: "Com o caixa organizado, sem saber o lucro de cada item",
    destaque: false,
  },
  {
    opcao: "Método Estrato",
    entrega: "Camadas do cardápio à decisão, conforme o plano",
    deixa: "Com os números e os próximos ajustes",
    destaque: true,
  },
];

export default function EstelaSection() {
  return (
    <section
      id="diferencial"
      data-layer="COMPARATIVO"
      data-theme="dark"
      aria-labelledby="diferencial-titulo"
      className="bg-obsidian text-on-dark on-dark"
    >
      <div className="arch-shell py-24 md:py-[144px]">
        <Reveal className="mb-12 md:mb-16">
          <p className="eyebrow text-accent-dark mb-4">Por que é diferente</p>
          <h2
            id="diferencial-titulo"
            className="text-[clamp(2.2rem,4.6vw,3.85rem)] leading-[1.03] tracking-[-0.024em] m-0"
          >
            Nem software, nem contador, nem BPO.
          </h2>
        </Reveal>

        <Reveal className="border border-hairline-dark rounded-[2px] bg-obsidian-card overflow-hidden">
          {/* Desktop: tabela comparativa limpa */}
          <div className="hidden md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline-dark bg-obsidian-elevated/60">
                  <th className="py-4 px-7 font-mono text-[11px] uppercase tracking-[0.1em] text-on-dark-muted w-[24%]">
                    <span className="sr-only">Modelo</span>
                  </th>
                  <th className="py-4 px-7 font-mono text-[11px] uppercase tracking-[0.1em] text-on-dark-muted w-[38%] border-l border-hairline-dark">
                    O que entrega
                  </th>
                  <th className="py-4 px-7 font-mono text-[11px] uppercase tracking-[0.1em] text-on-dark-muted w-[38%] border-l border-hairline-dark">
                    Onde deixa você
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARATIVO.map(({ opcao, entrega, deixa, destaque }) => (
                  <tr
                    key={opcao}
                    className={`border-t border-hairline-dark first:border-t-0 ${
                      destaque ? "bg-obsidian-elevated" : ""
                    }`}
                  >
                    <td
                      className={`py-6 px-7 font-serif text-xl ${
                        destaque ? "text-accent-dark font-semibold" : "text-on-dark"
                      }`}
                    >
                      {opcao}
                    </td>
                    <td
                      className={`py-6 px-7 text-[0.95rem] border-l border-hairline-dark ${
                        destaque ? "text-on-dark font-medium" : "text-on-dark-muted"
                      }`}
                    >
                      {entrega}
                    </td>
                    <td
                      className={`py-6 px-7 text-[0.95rem] border-l border-hairline-dark ${
                        destaque ? "text-on-dark font-medium" : "text-on-dark-muted"
                      }`}
                    >
                      {deixa}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: blocos empilhados sem rolagem horizontal */}
          <div className="md:hidden flex flex-col">
            {COMPARATIVO.map(({ opcao, entrega, deixa, destaque }, i) => (
              <div
                key={opcao}
                className={`p-5 ${i > 0 ? "border-t border-hairline-dark" : ""} ${
                  destaque ? "bg-obsidian-elevated border-l-2 border-l-accent-dark" : ""
                }`}
              >
                <h3
                  className={`font-serif text-xl mb-3 ${
                    destaque ? "text-accent-dark font-semibold" : "text-on-dark"
                  }`}
                >
                  {opcao}
                </h3>
                <dl className="m-0 flex flex-col gap-2.5 text-sm">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-dark-muted mb-0.5">
                      O que entrega
                    </dt>
                    <dd
                      className={`m-0 ${
                        destaque ? "text-on-dark font-medium" : "text-on-dark-muted"
                      }`}
                    >
                      {entrega}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-dark-muted mb-0.5">
                      Onde deixa você
                    </dt>
                    <dd
                      className={`m-0 ${
                        destaque ? "text-on-dark font-medium" : "text-on-dark-muted"
                      }`}
                    >
                      {deixa}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
