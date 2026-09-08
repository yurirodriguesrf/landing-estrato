import Image from "next/image";
import Reveal from "./RevealWrapper";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block shrink-0 border border-[#262B2E] text-[#949A9C] text-[10.5px] tracking-[.04em] px-3 py-2 rounded-sm"
      style={{ fontFamily: "var(--font-mono)" }}
    >
      {children}
    </span>
  );
}

const camadas = [
  {
    num: "01",
    layer: "OPERACIONAL",
    name: "Operacional",
    desc: "Primeiro, organizar o chão de fábrica. Produtos, insumos, fichas técnicas, tempo de preparo. Sem isso, qualquer número financeiro é mentira.",
    principle: "Sem ficha técnica precisa, qualquer análise financeira é um palpite.",
    tags: ["Fornecedores", "Insumos com histórico de custo", "Fichas técnicas", "Parâmetros de extração", "Produtos do cardápio"],
    bg: "var(--strata-01)",
    image: "/images/camada-01-operacional-ficha-tecnica.jpeg",
    imageAlt: "Barista pesando grãos de café numa balança de precisão, ao lado de uma ficha técnica de extração preenchida à mão",
  },
  {
    num: "02",
    layer: "FINANCEIRO",
    name: "Financeiro",
    desc: "Com a operação no lugar, registrar e controlar o que entra e o que sai. Faturamento real, CMV, despesas, DRE. Você para de achar e começa a saber.",
    principle: "O fechamento de 3 minutos por dia é o hábito que separa quem sobrevive de quem cresce.",
    tags: ["Fechamento diário", "Formas de pagamento", "Despesas por categoria", "DRE gerencial", "Metas mensais"],
    bg: "var(--strata-02)",
    image: "/images/camada-02-financeiro-dashboard-laptop.jpeg",
    imageAlt: "Dono de cafeteria consultando o dashboard financeiro no notebook, no balcão do estabelecimento",
  },
  {
    num: "03",
    layer: "RESULTADO",
    name: "Resultado",
    desc: "Agora os dados falam. Quais produtos lucram de verdade. Onde está o desperdício. O que está puxando a margem para baixo. A Estela traduz tudo isso em ações concretas.",
    principle: "O resultado não é só um número. É o diagnóstico que orienta o próximo movimento.",
    tags: ["Dashboard de indicadores", "CMV real", "Alertas automáticos", "Laudo mensal Estela", "Insights semanais por e-mail"],
    bg: "var(--strata-03)",
    image: "/images/camada-03-resultado-tablet-dashboard.jpeg",
    imageAlt: "Tablet exibindo gráficos de resultado e indicadores de desempenho sobre o balcão da cafeteria",
  },
  {
    num: "04",
    layer: "CRESCIMENTO",
    name: "Crescimento",
    desc: "Com o negócio estruturado e os resultados entendidos, crescer deixa de ser aposta. Vira planejamento.",
    principle: "Crescer sem base é construir sobre areia. Com as camadas alinhadas, escalar vira estratégia.",
    tags: ["Plano de crescimento personalizado", "Reunião estratégica mensal", "Simulação de cenários", "Consultoria especializada"],
    bg: "var(--strata-04)",
    image: "/images/camada-04-crescimento-consultoria.jpeg",
    imageAlt: "Dono de cafeteria e consultora apertando as mãos sobre um gráfico de crescimento desenhado à mão",
  },
];

export default function CamadasSection() {
  return (
    <>
      {/* Introdução — abre a sequência de camadas empilhadas */}
      <section
        className="layer relative"
        style={{ "--z": 4, background: "var(--strata-01)" } as React.CSSProperties}
        id="camadas"
      >
        <div className="max-w-6xl mx-auto px-6 py-8 md:py-0">
          <Reveal as="div">
            <span
              className="text-[#C16B45] text-xs font-semibold uppercase tracking-widest block mb-2 md:mb-3"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              O método · corte vertical
            </span>
            <h2
              className="text-[#F2F0E9] text-2xl md:text-5xl mb-3 md:mb-5 max-w-2xl leading-snug md:leading-tight"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Quatro camadas. Cada uma sustenta a seguinte.
            </h2>
            <p
              className="text-[#F2F0E9]/60 max-w-2xl text-sm md:text-lg leading-snug md:leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Você não pode ler o resultado antes de conhecer o custo. Não pode planejar o crescimento antes de controlar o caixa. A ordem não é burocracia — é o que faz o número ser verdade.
            </p>
          </Reveal>
        </div>
      </section>

      {/* As 4 camadas — cada uma um "estrato" full-viewport que a próxima
          soterra ao deslizar por cima (ver .stack / section.layer em globals.css) */}
      {camadas.map(({ num, layer, name, desc, principle, tags, bg, image, imageAlt }, i) => (
        <section
          key={num}
          className="layer relative overflow-hidden border-t border-[#262B2E]"
          style={{ "--z": 5 + i, background: bg } as React.CSSProperties}
          data-layer={layer}
        >
          <div className="relative max-w-6xl mx-auto px-6 py-6 md:py-0 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-3 md:gap-16 items-start md:items-center">
            <Reveal
              as="div"
              className="relative w-full h-[220px] md:h-[380px] rounded-xl overflow-hidden border border-[#262B2E] flex flex-col justify-end p-5 md:p-7"
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                loading="lazy"
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover -z-10"
              />
              <div
                className="absolute inset-0 -z-10"
                style={{ background: "linear-gradient(0deg, rgba(11,12,13,.88) 0%, rgba(11,12,13,.35) 55%, rgba(11,12,13,.05) 100%)" }}
                aria-hidden="true"
              />
              <span
                className="text-[#C16B45] text-xs font-semibold uppercase tracking-widest"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Camada {num}
              </span>
              <div
                className="text-[#F2F0E9] leading-none"
                style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(2.5rem, 1.5rem + 4vw, 5rem)" }}
              >
                {num}
              </div>
              <h3
                className="text-[#F2F0E9] text-2xl md:text-4xl leading-snug md:leading-tight"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {name}
              </h3>
            </Reveal>

            <Reveal as="div" delay={1} className="flex flex-col gap-2 md:gap-6 md:pt-1">
              <p
                className="text-[#F2F0E9]/70 text-[13px] md:text-lg leading-snug md:leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {desc}
              </p>
              <div className="border-l border-[#C16B45] pl-3 md:pl-5 flex flex-col gap-0.5 md:gap-1">
                <span
                  className="text-[#C16B45]/70 text-[10px] font-semibold uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  Princípio
                </span>
                <p
                  className="text-[#F2F0E9] text-[13px] md:text-lg italic leading-snug md:leading-relaxed max-w-[46ch]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {principle}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      ))}
    </>
  );
}
