import Image from "next/image";
import Reveal from "./RevealWrapper";

const CAMADAS = [
  {
    num: "01",
    nome: "Operacional",
    tag: "Equipe Estrato",
    desc: "Montamos as fichas técnicas reais dos seus produtos da Curva A, perdas de extração, rendimento e histórico de insumos.",
    tags: ["Fornecedores", "Insumos com histórico de custo", "Fichas técnicas", "Parâmetros de extração"],
    img: "/images/camada-01-operacional.webp",
    alt: "Mãos pesando grãos de café em uma balança de precisão, ao lado de uma ficha técnica",
  },
  {
    num: "02",
    nome: "Financeiro",
    tag: "3 min por dia",
    desc: "Você só lança o fechamento diário (faturamento e formas de pagamento). Nós organizamos despesas, CMV e DRE gerencial.",
    tags: ["Fechamento diário", "Formas de pagamento", "Despesas por categoria", "DRE gerencial"],
    img: "/images/camada-02-financeiro.webp",
    alt: "Dono de cafeteria diante de um laptop em uma mesa do salão",
  },
  {
    num: "03",
    nome: "Resultado",
    tag: "Estela + equipe",
    desc: "Monitoramento contínuo do CMV real, alertas quando um insumo sobe e laudo mensal mostrando exatamente onde o lucro está vazando.",
    tags: ["CMV real", "Alertas automáticos", "Laudo mensal", "Insights semanais"],
    img: "/images/camada-03-resultado.webp",
    alt: "Tablet com painel de indicadores sobre a mesa de madeira de uma cafeteria",
  },
  {
    num: "04",
    nome: "Crescimento",
    tag: "Direção mensal",
    desc: "Com a margem protegida e números confiáveis, cada reajuste, novo item de vitrine ou expansão deixa de ser aposta e vira plano.",
    tags: ["Plano de crescimento", "Simulação de cenários", "Decisão de preço"],
    img: "/images/camada-04-crescimento.webp",
    alt: "Dono de cafeteria e consultora apertando as mãos sobre a mesa do salão",
  },
];

export default function CamadasSection() {
  return (
    <section id="metodo" data-layer="MÉTODO" aria-labelledby="metodo-titulo" className="bg-surface">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-[88px] pb-12 md:pt-[136px] md:pb-16">
        <Reveal>
          <p className="eyebrow text-ink-muted mb-5">O Método · Corte vertical</p>
          <h2 id="metodo-titulo" className="h2-lg text-ink mb-6 max-w-3xl">
            Quatro camadas. A nossa equipe <em>opera cada uma</em> para você.
          </h2>
          <p className="measure text-ink-muted m-0">
            Você não precisa dominar planilhas. Enquanto você dedica 3 minutos no fechamento diário, estruturamos as quatro camadas que transformam movimento em margem.
          </p>
        </Reveal>
      </div>

      {/* Painéis empilháveis — nenhum ancestral tem overflow, para o sticky funcionar no iOS */}
      <div className="max-w-6xl mx-auto px-5 md:px-8 pb-24 md:pb-[136px] flex flex-col gap-8 md:gap-12">
        {CAMADAS.map(({ num, nome, tag, desc, tags, img, alt }) => (
          <article key={num} className="camada" data-layer={`CAMADA ${num}`} aria-labelledby={`camada-${num}`}>
            {/* Faixa de cabeçalho fixa: 48px (mobile) / 56px (desktop) = degrau do sticky */}
            <div className="camada-head flex items-center justify-between gap-4 px-6 md:px-10 border-b border-hairline">
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="font-mono text-xs text-accent" aria-hidden="true">
                  {num}
                </span>
                <h3 id={`camada-${num}`} className="font-serif text-lg md:text-xl text-ink leading-none m-0">
                  <span className="sr-only">Camada {num}: </span>
                  {nome}
                </h3>
              </div>
              <span className="eyebrow text-ink-muted text-right whitespace-nowrap">{tag}</span>
            </div>

            <div className="grid md:grid-cols-12">
              {/* Foto limpa, sem overlay */}
              <div className="relative w-full overflow-hidden bg-surface aspect-[16/10] md:aspect-auto md:min-h-[420px] md:col-span-6">
                <Image
                  src={img}
                  alt={alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1152px) 544px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="md:col-span-6 p-6 md:p-10 flex flex-col justify-between gap-8">
                <div>
                  <span className="block font-serif italic text-4xl md:text-6xl text-accent leading-none mb-5" aria-hidden="true">
                    {num}
                  </span>
                  <p className="m-0 max-w-[44ch] text-ink-muted">{desc}</p>
                </div>
                <ul className="list-none p-0 m-0 border-t border-hairline pt-4 font-mono text-[11px] tracking-[0.06em] text-ink-muted flex flex-wrap gap-x-2 gap-y-1">
                  {tags.map((t, k) => (
                    <li key={t}>
                      {t}
                      {k < tags.length - 1 && <span aria-hidden="true"> ·</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
        {/* Respiro: mantém o empilhamento fixo por mais um trecho de rolagem antes de soltar */}
        <div aria-hidden="true" className="h-[22vh] md:h-[26vh]" />
      </div>
    </section>
  );
}
