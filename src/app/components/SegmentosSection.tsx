"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./RevealWrapper";

const SEGMENTOS = [
  {
    nome: "Cafeterias de especialidade",
    codigo: "COLEÇÃO 01 · EXTRAÇÃO",
    img: "/images/segmentos/cafeterias.webp",
    alt: "Xícara de café espresso artesanal com crema densa sobre superfície mineral",
    desc: "Do espresso curto ao filtrado V60, cada bebida com dose, purga, vaporização e margem auditadas.",
    pontos: [
      "Dose, rendimento real e perda de moagem por receita",
      "Rastreamento do custo do grão por torra, safra e fornecedor",
      "Margem líquida real de cada bebida quente ou gelada do cardápio",
    ],
  },
  {
    nome: "Confeitarias & docerias artesanais",
    codigo: "COLEÇÃO 02 · PATISSERIE",
    img: "/images/segmentos/docerias.webp",
    alt: "Tartelette artesanal de frutas vermelhas frescas e creme de baunilha",
    desc: "Sub-receitas encadeadas e insumos sensíveis exigem engenharia precisa por fornada e por fatia.",
    pontos: [
      "Bases, recheios e coberturas encadeados com custo atualizado em cascata",
      "Impacto imediato da sazonalidade de frutas, laticínios e chocolate nobre",
      "Controle de rendimento por assadeira e quebra de vitrine",
    ],
  },
  {
    nome: "Padarias de fermentação natural",
    codigo: "COLEÇÃO 03 · PANIFICAÇÃO",
    img: "/images/segmentos/padarias.webp",
    alt: "Pão rústico de fermentação natural cortado revelando alvéolos abertos sobre madeira",
    desc: "Fermentação longa, farinhas especiais e manteiga importada: cada grama precisa sustentar o preço.",
    pontos: [
      "Evaporação de forno, hidratação e perda de laminação calculadas",
      "Reajuste de farinha e manteiga refletido antes de corroer o giro matinal",
      "Engenharia de aproveitamento nobre para zerar desperdício de produção",
    ],
  },
  {
    nome: "Bistrôs & casas de brunch",
    codigo: "COLEÇÃO 04 · COZINHA DE SALÃO",
    img: "/images/segmentos/bistros.webp",
    alt: "Tartine artesanal com ovo pochê no ponto ao lado de café especial",
    desc: "Cardápio autoral enxuto e hospitalidade alta pedem clareza sobre quais pratos realmente financiam a casa.",
    pontos: [
      "Custo completo do prato empratado, guarnições e finalizações",
      "Leitura de ticket médio e margem combinada entre cozinha e bar de café",
      "Matriz de cardápio cruzando popularidade de salão e lucro líquido",
    ],
  },
];

export default function SegmentosSection() {
  const [aberto, setAberto] = useState(0);
  const [previa, setPrevia] = useState(0);

  const selecionar = (i: number) => {
    setAberto(i);
    setPrevia(i);
  };

  return (
    <section
      id="segmentos"
      data-layer="SEGMENTOS"
      aria-labelledby="segmentos-titulo"
      className="bg-paper hairline-top"
    >
      <div className="arch-shell py-24 md:py-[140px]">
        <Reveal className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent mb-4">
              05 · Nascido no café · Feito para a produção artesanal
            </p>
            <h2 id="segmentos-titulo" className="h2 text-ink m-0">
              Onde a ficha técnica decide a sobrevivência da margem.
            </h2>
          </div>
          <p className="lg:col-span-5 text-ink-muted m-0">
            Atendemos operações em que o produto nasce na bancada da casa — onde receita autoral, insumo nobre e atendimento de balcão caminham juntos.
          </p>
        </Reveal>

        <Reveal className="grid md:grid-cols-12 gap-10 lg:gap-16 md:items-start">
          {/* Lista expansível com CSS Grid suave e restauração de prévia no onMouseLeave */}
          <ul
            className="md:col-span-7 list-none p-0 m-0 border-b border-hairline"
            onMouseLeave={() => setPrevia(aberto)}
          >
            {SEGMENTOS.map((s, i) => {
              const open = aberto === i;
              return (
                <li
                  key={s.nome}
                  className="border-t border-hairline"
                  onMouseEnter={() => setPrevia(i)}
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={`seg-btn-${i}`}
                      aria-expanded={open}
                      aria-controls={`seg-painel-${i}`}
                      onClick={() => selecionar(i)}
                      className="w-full min-h-[68px] py-4 flex items-center gap-5 text-left bg-transparent border-0 cursor-pointer group"
                    >
                      <span className="font-mono text-[11px] tracking-[0.1em] text-accent w-6 tnum">
                        0{i + 1}
                      </span>
                      <span className="font-serif text-[1.45rem] lg:text-[1.8rem] leading-tight text-ink flex-1 group-hover:text-accent transition-colors">
                        {s.nome}
                      </span>
                      <span className="faq-icon text-accent" aria-hidden="true" />
                    </button>
                  </h3>

                  <div
                    id={`seg-painel-${i}`}
                    role="region"
                    aria-labelledby={`seg-btn-${i}`}
                    data-open={open}
                    className="accordion-grid"
                  >
                    <div className="accordion-inner">
                      <div className="pb-8 pl-0 md:pl-11 pt-1">
                        {/* Mobile: imagem dentro do painel */}
                        <div className="relative w-full overflow-hidden bg-surface mb-5 md:hidden aspect-[16/10] rounded-[2px]">
                          <Image
                            src={s.img}
                            alt={s.alt}
                            fill
                            loading="lazy"
                            sizes="100vw"
                            className="object-cover"
                          />
                        </div>
                        <p className="text-ink-muted mb-5 max-w-[52ch]">
                          {s.desc}
                        </p>
                        <ul className="list-none p-0 m-0">
                          {s.pontos.map((p) => (
                            <li
                              key={p}
                              className="border-t border-hairline py-3 text-[0.9375rem] text-ink flex items-baseline gap-3"
                            >
                              <span
                                className="font-mono text-[10px] text-accent"
                                aria-hidden="true"
                              >
                                —
                              </span>
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Desktop: vitrine editorial com crossfade real e leve settle de escala */}
          <div className="hidden md:block md:col-span-5 sticky top-28" aria-hidden="true">
            <div className="relative w-full overflow-hidden bg-surface border border-hairline rounded-[2px] aspect-[4/5]">
              {SEGMENTOS.map((s, i) => {
                const visivel = previa === i;
                return (
                  <Image
                    key={s.img}
                    src={s.img}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 36vw, 42vw"
                    className={`object-cover transition-all duration-700 ease-out ${
                      visivel
                        ? "opacity-100 scale-100 z-10"
                        : "opacity-0 scale-[1.04] z-0"
                    }`}
                  />
                );
              })}
            </div>
            <div className="pt-3 flex items-center justify-between font-mono text-[10.5px] tracking-[0.09em] uppercase text-ink-subtle">
              <span>{SEGMENTOS[previa].codigo}</span>
              <span className="tnum">0{previa + 1} / 04</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
