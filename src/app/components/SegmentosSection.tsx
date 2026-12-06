"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./RevealWrapper";

const SEGMENTOS = [
  {
    nome: "Cafeterias de especialidade",
    img: "/images/segmentos/cafeterias.webp",
    alt: "Xícara de café espresso fumegante sobre pedra escura",
    desc: "Do espresso ao método, cada extração com custo conhecido e margem calculada.",
    pontos: ["Dose, rendimento e perda por extração", "Custo do grão por safra e fornecedor", "Margem real de cada bebida do cardápio"],
  },
  {
    nome: "Confeitarias & docerias artesanais",
    img: "/images/segmentos/docerias.webp",
    alt: "Torta de frutas vermelhas sobre pedra escura",
    desc: "Fichas técnicas complexas e sazonalidade forte pedem controle de custo por receita.",
    pontos: ["Sub-receitas encadeadas com custo próprio", "Sazonalidade de fruta e chocolate", "Rendimento real por fornada"],
  },
  {
    nome: "Padarias de fermentação natural",
    img: "/images/segmentos/padarias.webp",
    alt: "Pão de fermentação natural cortado ao meio",
    desc: "Fermentação longa, insumo caro, margem apertada. Cada grama de farinha tem que justificar o preço.",
    pontos: ["Perda de fermentação e quebra de forno", "Custo por hora de mão de obra na massa", "Reajuste de farinha refletido no preço"],
  },
  {
    nome: "Bistrôs & casas de brunch",
    img: "/images/segmentos/bistros.webp",
    alt: "Torrada com abacate e ovo pochê ao lado de uma xícara de café",
    desc: "Cardápio enxuto e experiência premium exigem saber exatamente o que dá lucro.",
    pontos: ["Custo por prato montado, não por insumo", "Ticket médio por turno e por mesa", "Engenharia de cardápio por margem"],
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
    <section id="segmentos" data-layer="SEGMENTOS" aria-labelledby="segmentos-titulo" className="bg-paper hairline-top">
      <Reveal className="max-w-6xl mx-auto px-5 md:px-8 py-[88px] md:py-[136px]">
        <p className="eyebrow text-ink-muted mb-5">Nascido no café · Feito para o balcão</p>
        <h2 id="segmentos-titulo" className="h2 text-ink mb-14 md:mb-20 max-w-3xl">
          Onde a ficha técnica <em>decide o jogo.</em>
        </h2>

        <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 md:items-start">
          <ul className="list-none p-0 m-0 border-b border-hairline">
            {SEGMENTOS.map((s, i) => {
              const open = aberto === i;
              return (
                <li key={s.nome} className="border-t border-hairline" onMouseEnter={() => setPrevia(i)}>
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={`seg-btn-${i}`}
                      aria-expanded={open}
                      aria-controls={`seg-painel-${i}`}
                      onClick={() => selecionar(i)}
                      className="w-full min-h-[64px] py-4 flex items-center gap-5 text-left bg-transparent border-0 cursor-pointer"
                    >
                      <span className="font-mono text-[11px] tracking-[0.1em] text-accent w-6">0{i + 1}</span>
                      <span className="font-serif text-[1.5rem] md:text-[1.75rem] leading-tight text-ink flex-1">{s.nome}</span>
                      <span className="faq-icon text-accent" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={`seg-painel-${i}`}
                    role="region"
                    aria-labelledby={`seg-btn-${i}`}
                    hidden={!open}
                    className="pb-8 pl-11"
                  >
                    {/* Mobile: imagem dentro do painel */}
                    <div className="relative w-full overflow-hidden bg-surface mb-6 md:hidden" style={{ aspectRatio: "4 / 3" }}>
                      <Image src={s.img} alt={s.alt} fill loading="lazy" sizes="100vw" className="object-cover" />
                    </div>
                    <p className="text-ink-muted mb-5">{s.desc}</p>
                    <ul className="list-none p-0 m-0">
                      {s.pontos.map((p) => (
                        <li key={p} className="border-t border-hairline py-3 text-[0.9375rem] text-ink">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Desktop: prévia limpa da coleção selecionada */}
          <div className="hidden md:block sticky top-28" aria-hidden="true">
            <div className="relative w-full overflow-hidden bg-surface" style={{ aspectRatio: "4 / 5" }}>
              <Image
                key={SEGMENTOS[previa].img}
                src={SEGMENTOS[previa].img}
                alt=""
                fill
                loading="lazy"
                sizes="40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
