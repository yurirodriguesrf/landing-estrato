import Image from "next/image";
import Reveal from "./RevealWrapper";

const CAMADAS = [
  {
    num: "01",
    cota: "-8.5m",
    nome: "Operacional",
    tag: "Operada pela Equipe Estrato",
    tituloInterno: "Engenharia de ficha técnica da Curva A",
    desc: "Mapeamos os produtos que puxam o seu faturamento: gramatura real, perda de moagem e cocção, fator de rendimento e histórico vivo de custo por fornecedor.",
    specLabel: "ARTEFATO ENTREGUE · PLANTA DE CUSTO UNITÁRIO",
    specs: [
      ["Escopo inicial", "Produtos líderes (Curva A)"],
      ["Variáveis medidas", "Gramatura + perda + embalagem"],
      ["Atualização", "Contínua a cada nova nota"],
    ],
    tags: ["Fornecedores", "Histórico de insumos", "Fichas técnicas", "Rendimento real"],
    img: "/images/camada-01-operacional.webp",
    alt: "Barista pesando grãos de café torrado em balança digital de precisão sobre bancada de carvalho sob luz natural",
  },
  {
    num: "02",
    cota: "-18.0m",
    nome: "Financeiro",
    tag: "Você: 3 min/dia · Nós: o resto",
    tituloInterno: "Fechamento diário sem planilha pesada",
    desc: "Sua única rotina é informar o fechamento do caixa do dia e as formas de pagamento em cerca de 3 minutos. Nossa equipe organiza despesas, taxas de maquininha, CMV e DRE gerencial.",
    specLabel: "DIVISÃO DE OPERAÇÃO · ROTINA BLINDADA",
    specs: [
      ["Responsabilidade do dono", "Fechamento diário (~3 min)"],
      ["Operação Equipe Estrato", "Categorização + taxas + DRE"],
      ["Visão resultante", "Lucro operacional limpo"],
    ],
    tags: ["Fechamento em 3 min", "Taxas por meio de pagamento", "Despesas categorizadas", "DRE gerencial"],
    img: "/images/camada-02-financeiro.webp",
    alt: "Balcão de pedra travertino ao fim da tarde com caderno encadernado em linho terracota, caneta e xícara de cerâmica",
  },
  {
    num: "03",
    cota: "-29.5m",
    nome: "Resultado",
    tag: "Estela IA + Analistas",
    tituloInterno: "Vigilância de margem antes do mês fechar",
    desc: "Cruzamos as fichas técnicas com os fechamentos reais para detectar desvios de CMV na semana em que acontecem — acompanhados do laudo executivo mensal.",
    specLabel: "PROTOCOLO DE VIGILÂNCIA · CMV REAL VS. TEÓRICO",
    specs: [
      ["Frequência de alerta", "Semanal por e-mail (desvios)"],
      ["Fechamento analítico", "Laudo mensal revisado"],
      ["Foco de ação", "Correção exata em R$ por item"],
    ],
    tags: ["CMV real auditado", "Alertas de alta de insumo", "Raio-X de margem", "Laudo mensal"],
    img: "/images/camada-03-resultado.webp",
    alt: "Corte estratigráfico macro mostrando camadas minerais, argila terracota e grãos de café compactados",
  },
  {
    num: "04",
    cota: "-42.0m",
    nome: "Crescimento",
    tag: "Direção Estratégica Mensal",
    tituloInterno: "Precificação e expansão sobre rocha firme",
    desc: "Com a base limpa e a margem protegida, cada reajuste de cardápio, lançamento sazonal de vitrine ou passo de expansão deixa de ser aposta no escuro e vira plano calculado.",
    specLabel: "MATRIZ DE DECISÃO · PRÓXIMO PASSO",
    specs: [
      ["Engenharia de cardápio", "Mix de margem × popularidade"],
      ["Simulação de cenários", "Impacto de preço e volume"],
      ["Horizonte", "Crescimento previsível de caixa"],
    ],
    tags: ["Simulação de cenários", "Decisão de preço", "Mix de vitrine", "Plano de crescimento"],
    img: "/images/camada-04-crescimento.webp",
    alt: "Salão iluminado de cafeteria e padaria artesanal em pleno funcionamento sob luz natural da manhã",
  },
];

export default function CamadasSection() {
  return (
    <section
      id="metodo"
      data-layer="MÉTODO"
      aria-labelledby="metodo-titulo"
      className="bg-surface hairline-top"
    >
      <div className="arch-shell pt-20 pb-12 md:pt-[132px] md:pb-16">
        <Reveal className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent mb-4">02 · O Método · Corte vertical</p>
            <h2 id="metodo-titulo" className="h2-lg text-ink m-0">
              Quatro camadas. A nossa equipe <em>opera cada uma</em> para você.
            </h2>
          </div>
          <p className="lg:col-span-5 text-ink-muted m-0">
            Enquanto você dedica 3 minutos ao fechamento do dia, estruturamos e acompanhamos os quatro estratos que transformam fluxo de balcão em lucro líquido.
          </p>
        </Reveal>
      </div>

      {/* Fichários estratigráficos empilháveis (position: sticky calibrado para notebooks e mobile) */}
      <div className="arch-shell pb-20 md:pb-[128px] flex flex-col gap-7 md:gap-10">
        {CAMADAS.map(
          ({
            num,
            cota,
            nome,
            tag,
            tituloInterno,
            desc,
            specLabel,
            specs,
            tags,
            img,
            alt,
          }) => (
            <article
              key={num}
              className="camada"
              data-layer={`CAMADA ${num}`}
              aria-labelledby={`camada-${num}`}
            >
              {/* Barra superior de fichário técnico: 44px mobile / 50px desktop */}
              <div className="camada-head flex items-center justify-between gap-4 px-5 md:px-8 border-b border-hairline">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="font-mono text-xs font-medium text-accent tnum"
                    aria-hidden="true"
                  >
                    {num}
                  </span>
                  <span className="h-3 w-px bg-hairline" aria-hidden="true" />
                  <h3
                    id={`camada-${num}`}
                    className="font-serif text-lg md:text-[1.2rem] text-ink leading-none m-0 truncate"
                  >
                    <span className="sr-only">Camada {num}: </span>
                    {nome}
                  </h3>
                  <span className="hidden sm:inline font-mono text-[10px] tracking-[0.08em] text-ink-subtle tnum">
                    ({cota})
                  </span>
                </div>
                <span className="eyebrow text-ink-muted text-right whitespace-nowrap text-[10px] md:text-[11px]">
                  {tag}
                </span>
              </div>

              <div className="grid md:grid-cols-12">
                {/* Fotografia editorial limpa */}
                <div className="relative w-full overflow-hidden bg-surface aspect-[16/10] md:aspect-auto md:min-h-[380px] lg:min-h-[410px] md:col-span-5 border-b md:border-b-0 md:border-r border-hairline">
                  <Image
                    src={img}
                    alt={alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1280px) 520px, (min-width: 768px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>

                {/* Especificação arquitetônica da camada (substitui o número gigante repetido) */}
                <div className="md:col-span-7 p-5 sm:p-7 lg:p-9 flex flex-col justify-between gap-6">
                  <div>
                    <h4 className="font-serif text-2xl lg:text-[1.75rem] leading-tight text-ink mb-3">
                      {tituloInterno}
                    </h4>
                    <p className="m-0 max-w-[54ch] text-[0.95rem] md:text-base text-ink-muted leading-relaxed">
                      {desc}
                    </p>
                  </div>

                  {/* Mini-planta técnica da entrega */}
                  <div className="border border-hairline rounded-[2px] bg-paper/70 px-4 py-3.5">
                    <p className="font-mono text-[10px] tracking-[0.11em] uppercase text-accent mb-2.5">
                      {specLabel}
                    </p>
                    <dl className="m-0 grid sm:grid-cols-3 gap-3">
                      {specs.map(([k, v]) => (
                        <div
                          key={k}
                          className="border-t sm:border-t-0 sm:border-l first:border-0 border-hairline pt-2 sm:pt-0 sm:pl-3 first:pl-0"
                        >
                          <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-subtle mb-0.5">
                            {k}
                          </dt>
                          <dd className="m-0 text-xs font-medium text-ink leading-snug">
                            {v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <ul className="list-none p-0 m-0 border-t border-hairline pt-3.5 font-mono text-[10.5px] tracking-[0.06em] text-ink-muted flex flex-wrap gap-x-2 gap-y-1">
                    {tags.map((t, k) => (
                      <li key={t}>
                        {t}
                        {k < tags.length - 1 && (
                          <span aria-hidden="true"> ·</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          )
        )}
        <div aria-hidden="true" className="h-[14vh] md:h-[18vh]" />
      </div>
    </section>
  );
}
