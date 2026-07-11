"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block bg-[#2E3237] text-[#F2F0E9]/70 text-xs px-2.5 py-1 rounded"
      style={{ fontFamily: "var(--font-mono)" }}
    >
      {children}
    </span>
  );
}

const camadas = [
  {
    num: "01",
    label: "CAMADA 01 · FUNDAÇÃO",
    name: "Operacional",
    desc: "A fundação de tudo. Sem conhecer o custo real de cada produto, qualquer análise financeira é imprecisa. Aqui o sistema aprende o que sua cafeteria produz e quanto cada item verdadeiramente custa.",
    quote: '"Sem ficha técnica precisa, qualquer análise financeira é um palpite."',
    tags: ["Fornecedores", "Insumos com histórico de custo", "Fichas técnicas", "Parâmetros de extração", "Produtos do cardápio"],
  },
  {
    num: "02",
    label: "CAMADA 02 · DISCIPLINA",
    name: "Financeiro",
    desc: "A disciplina que sustenta o negócio. Com base operacional sólida, o controle financeiro vira uma rotina de 3 minutos por dia.",
    quote: '"O fechamento de 3 minutos por dia é o hábito que separa quem sobrevive de quem cresce."',
    tags: ["Fechamento diário", "Formas de pagamento", "Despesas por categoria", "DRE gerencial", "Metas mensais"],
  },
  {
    num: "03",
    label: "CAMADA 03 · INTELIGÊNCIA",
    name: "Resultado",
    desc: "A inteligência que transforma dado em decisão. CMV real por produto, alertas automáticos e o laudo da Estela — a IA que lê os números e diz o que fazer.",
    quote: '"O resultado não é só um número. É o diagnóstico que orienta o próximo movimento."',
    tags: ["Dashboard de indicadores", "CMV real", "Alertas automáticos", "Laudo mensal Estela", "Insights semanais por e-mail"],
  },
  {
    num: "04",
    label: "CAMADA 04 · ESTRATÉGIA",
    name: "Crescimento",
    desc: 'A estratégia que só é possível com as três camadas anteriores funcionando. Quando operação, financeiro e resultado estão alinhados, a pergunta muda: não é mais "quanto sobrou?" — é "como crescer com sustentabilidade?"',
    quote: '"Crescer sem base é construir sobre areia. Com as camadas alinhadas, escalar vira estratégia."',
    tags: ["Plano de crescimento personalizado", "Reunião estratégica mensal", "Simulação de cenários", "Consultoria especializada"],
  },
];

export default function CamadasSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Animate each card individually when it enters the viewport
      gsap.utils.toArray<HTMLElement>(".camada-card").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          x: -40,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });

      // Animate the vertical line drawing down
      gsap.from(".camadas-line-draw", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1.2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-14 md:py-24 bg-[#272A2E]" id="camadas">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span
            className="text-[#C16B45] text-xs font-semibold uppercase tracking-widest block mb-3"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            O método
          </span>
          <h2
            className="text-[#F2F0E9] text-3xl md:text-4xl mb-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Gestão em Camadas.<br />Uma base para cada decisão.
          </h2>
          <p
            className="text-[#F2F0E9]/60 max-w-2xl mx-auto text-base leading-relaxed"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Não é possível analisar resultado sem controle financeiro. Não é possível controlar finanças sem conhecer a operação. O Método Estrato estrutura essa lógica em quatro camadas interdependentes.
          </p>
        </div>

        <div className="relative pl-10 md:pl-14">
          {/* Vertical line */}
          <div
            className="camadas-line-draw absolute left-0 top-0 bottom-0 w-px bg-[#2E3237] overflow-hidden"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-12">
            {camadas.map(({ num, label, name, desc, quote, tags }) => (
              <div key={num} className="camada-card relative">
                {/* Dot */}
                <div
                  className="absolute -left-10 md:-left-14 top-1 w-6 h-6 rounded-full border-2 border-[#C16B45] bg-[#272A2E] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="w-2 h-2 rounded-full bg-[#C16B45]" />
                </div>

                <div className="bg-[#1F2124] border border-[#2E3237] rounded-xl p-6 md:p-8">
                  <div
                    className="text-[#C16B45] text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {label}
                  </div>
                  <h3
                    className="text-[#F2F0E9] text-2xl mb-3"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {name}
                  </h3>
                  <p
                    className="text-[#F2F0E9]/70 text-sm leading-relaxed mb-4"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {desc}
                  </p>
                  <p
                    className="text-[#F2F0E9]/40 text-sm italic border-l-2 border-[#C16B45]/40 pl-4 mb-5"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {quote}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
