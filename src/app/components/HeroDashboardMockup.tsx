"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const kpis = [
  { label: "CMV", value: "28,4%" },
  { label: "Faturamento", value: "R$ 8.420" },
  { label: "Margem", value: "34,1%" },
];

/**
 * Prova visual do painel real do Método Estrato, flutuando ao lado do
 * headline no hero (desktop). Reaproveita o mesmo cenário do Café Aurora
 * já usado no mockup de e-mail da EstelaSection — mesma "cliente" fictícia
 * em vez de inventar uma segunda, e o mesmo tom de decisão (não é chat:
 * é o card de "decisão recomendada" que a Estela manda por e-mail).
 * Números ilustrativos, card puramente decorativo (aria-hidden).
 */
export default function HeroDashboardMockup() {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || !cardRef.current) return;

      // Flutuação sutil e independente da animação de entrada (que roda
      // na classe .hero-stagger do wrapper) — por isso o loop vive num
      // elemento filho, sem disputar a propriedade `y` com aquele tween.
      gsap.to(cardRef.current, {
        y: -14,
        duration: 5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    },
    { scope: cardRef }
  );

  return (
    <div
      aria-hidden="true"
      className="hero-stagger hidden xl:flex absolute right-[4%] top-0 bottom-0 items-center z-10 pointer-events-none"
    >
      <div
        ref={cardRef}
        className="w-[300px] rounded-2xl border border-[#262B2E] bg-[#15171A]/95 backdrop-blur-md shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#262B2E]">
          <span
            className="text-[#F2F0E9]/70 text-[10px] uppercase tracking-widest"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Painel · Café Aurora
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#C16B45]" />
        </div>

        <div className="grid grid-cols-3 gap-px bg-[#262B2E]">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="bg-[#15171A] px-3 py-3">
              <p
                className="text-[#F2F0E9]/50 text-[9px] uppercase tracking-widest mb-1"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {kpi.label}
              </p>
              <p
                className="text-[#F2F0E9] text-sm font-semibold"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        <div className="p-4">
          <div className="bg-[#0B0C0D] border border-[#C16B45]/30 rounded-lg p-3">
            <p
              className="text-[#F2F0E9]/80 text-xs leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              <span className="text-[#C16B45] font-semibold">Estela: </span>
              CMV do cappuccino 2,8pp acima da meta. Ajuste o preço em R$ 0,40 antes do próximo fechamento.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
