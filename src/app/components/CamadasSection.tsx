import Image from "next/image";
import Reveal from "./RevealWrapper";

const CAMADAS = [
  {
    num: "01",
    nome: "Operacional",
    tag: "Feito pela equipe Estrato",
    desc: "Montamos as fichas técnicas reais dos seus produtos da Curva A, perdas de extração, rendimento e histórico de insumos.",
    tags: ["Fornecedores", "Insumos com histórico de custo", "Fichas técnicas", "Parâmetros de extração"],
    img: "/images/camada-01-operacional.webp",
    alt: "Mãos pesando grãos de café em uma balança de precisão, ao lado de uma ficha técnica",
  },
  {
    num: "02",
    nome: "Financeiro",
    tag: "Sua única rotina: 3 min/dia",
    desc: "Você só lança o fechamento diário (faturamento e formas de pagamento). Nós organizamos despesas, CMV e DRE gerencial.",
    tags: ["Fechamento diário", "Formas de pagamento", "Despesas por categoria", "DRE gerencial"],
    img: "/images/camada-02-financeiro.webp",
    alt: "Dono de cafeteria diante de um laptop em uma mesa do salão",
  },
  {
    num: "03",
    nome: "Resultado",
    tag: "Inteligência Estela + equipe",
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
      <div className="max-w-6xl mx-auto px-5 md:px-8 pb-24 md:pb-[136px]">
        {CAMADAS.map(({ num, nome, tag, desc, tags, img, alt }) => (
          <article key={num} className="camada" data-layer={`CAMADA ${num}`} aria-labelledby={`camada-${num}`}>
            <Image
              src={img}
              alt={alt}
              fill
              loading="lazy"
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              aria-hidden="true"
              style={{ background: "linear-gradient(180deg, rgba(22,21,20,0.62) 0%, rgba(22,21,20,0.92) 100%)" }}
            />
            <div className="relative z-10 flex flex-col justify-between gap-10 min-h-[440px] md:min-h-[520px] p-6 md:p-12">
              <div className="flex items-start justify-between gap-4">
                <span className="font-serif text-[3rem] md:text-[4.5rem] leading-none text-accent-dark" aria-hidden="true">
                  {num}
                </span>
                <span className="eyebrow text-on-dark-muted text-right max-w-[16ch] md:max-w-none pt-2">{tag}</span>
              </div>
              <div>
                <h3 id={`camada-${num}`} className="text-[2rem] md:text-5xl leading-[1.05] tracking-[-0.02em] mb-4">
                  <span className="sr-only">Camada {num}: </span>
                  {nome}
                </h3>
                <p className="m-0 max-w-[52ch] text-on-dark">{desc}</p>
              </div>
              <ul className="list-none p-0 m-0 font-mono text-[11px] tracking-[0.06em] text-on-dark-muted flex flex-wrap gap-x-2 gap-y-1">
                {tags.map((t, k) => (
                  <li key={t}>
                    {t}
                    {k < tags.length - 1 && <span aria-hidden="true"> ·</span>}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        {/* Respiro: mantém o empilhamento fixo por mais um trecho de rolagem antes de soltar */}
        <div aria-hidden="true" className="h-[22vh] md:h-[26vh]" />
      </div>
    </section>
  );
}
