import Reveal from "./RevealWrapper";
import { EstratoMark } from "./BrandMarks";

const PILARES_DIRECAO = [
  {
    codigo: "01",
    titulo: "Dados a serviço do planejamento",
    texto: "Número solto em planilha só gera ansiedade. Dado estruturado mostra onde pisar no próximo trimestre.",
  },
  {
    codigo: "02",
    titulo: "Linguagem de dono, sem jargão",
    texto: "Traduzimos CMV, margem de contribuição e DRE em ações diretas de cardápio, compra e preço.",
  },
  {
    codigo: "03",
    titulo: "Acompanhamento próximo",
    texto: "Tecnologia própria nos bastidores somada à leitura humana do contexto real da sua operação.",
  },
];

export default function DirecaoSection() {
  return (
    <section
      id="direcao"
      data-layer="DIREÇÃO"
      aria-labelledby="direcao-titulo"
      className="bg-paper hairline-top"
    >
      <div className="arch-shell py-24 md:py-[136px]">
        <Reveal className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Cartão arquitetônico de credencial e método */}
          <div className="lg:col-span-5 border border-hairline rounded-[2px] bg-surface p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div>
              <p className="eyebrow text-accent mb-5">06 · Quem assina a direção</p>
              <div className="flex items-center gap-4 pb-6 border-b border-hairline">
                <EstratoMark size={40} />
                <div>
                  <h3 className="font-serif text-2xl text-ink leading-tight m-0">
                    Yuri Rodrigues
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mt-1 mb-0">
                    Fundador · Método Estrato
                  </p>
                </div>
              </div>

              <dl className="m-0 pt-5 flex flex-col gap-3 font-mono text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-subtle uppercase tracking-[0.06em]">Base</dt>
                  <dd className="m-0 text-ink text-right">Marketing &amp; Inteligência de Dados</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3 border-t border-hairline">
                  <dt className="text-ink-subtle uppercase tracking-[0.06em]">Foco</dt>
                  <dd className="m-0 text-ink text-right">Gestão e Planejamento Orientados por Margem</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3 border-t border-hairline">
                  <dt className="text-ink-subtle uppercase tracking-[0.06em]">Operação</dt>
                  <dd className="m-0 text-ink text-right">Atendimento direto no diagnóstico</dd>
                </div>
              </dl>
            </div>

            {/* Diagrama vetorial linear: Do Balcão ao Planejamento */}
            <div className="pt-5 border-t border-hairline">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle mb-3">
                CADEIA DE DECISÃO ESTRATO
              </p>
              <svg
                viewBox="0 0 360 44"
                className="w-full h-auto"
                role="img"
                aria-label="Fluxo: Balcão para Dados Limpos, Margem Real e Planejamento"
              >
                <line x1="16" y1="14" x2="344" y2="14" stroke="rgba(26,25,24,0.22)" strokeWidth="1" />
                <circle cx="24" cy="14" r="4" fill="#1A1918" />
                <circle cx="132" cy="14" r="4" fill="#1A1918" />
                <circle cx="240" cy="14" r="4" fill="#9E3E22" />
                <rect x="338" y="10" width="8" height="8" fill="#9E3E22" />
                <text x="24" y="34" fontSize="8.5" fontFamily="monospace" fill="#57534E" textAnchor="start">
                  BALCÃO
                </text>
                <text x="132" y="34" fontSize="8.5" fontFamily="monospace" fill="#57534E" textAnchor="middle">
                  DADOS LIMPOS
                </text>
                <text x="240" y="34" fontSize="8.5" fontFamily="monospace" fill="#9E3E22" textAnchor="middle">
                  MARGEM REAL
                </text>
                <text x="346" y="34" fontSize="8.5" fontFamily="monospace" fill="#1A1918" textAnchor="end">
                  PLANO
                </text>
              </svg>
            </div>
          </div>

          {/* Manifesto autoral do fundador (inspirado na página institucional da Floema) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h2 id="direcao-titulo" className="h2 text-ink mb-6">
                Talento enche o salão. Dados bem lidos constroem a empresa.
              </h2>

              <p className="text-ink text-lg md:text-[1.2rem] leading-relaxed mb-5">
                &ldquo;Sou formado em Marketing e sempre fui fascinado pelo poder que os dados têm quando saem das planilhas frias e entram na gestão e no planejamento real de uma empresa. Na alimentação artesanal, vi de perto negócios brilhantes no produto trabalharem no escuro quando o assunto era margem.&rdquo;
              </p>

              <p className="text-ink-muted leading-relaxed mb-10">
                O Método Estrato nasceu como serviço exatamente para resolver essa distância: unir rigor analítico e posicionamento de cardápio sem tirar o dono de onde ele gera mais valor — a experiência do balcão. Quando você conhece o custo exato de cada receita, planejar o próximo passo deixa de dar frio na barriga.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 pt-8 border-t border-hairline">
              {PILARES_DIRECAO.map((p) => (
                <div key={p.codigo}>
                  <span className="font-mono text-[11px] text-accent block mb-2">
                    {p.codigo}
                  </span>
                  <h4 className="font-serif text-lg text-ink leading-snug mb-1.5">
                    {p.titulo}
                  </h4>
                  <p className="m-0 text-xs leading-relaxed text-ink-muted">
                    {p.texto}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
