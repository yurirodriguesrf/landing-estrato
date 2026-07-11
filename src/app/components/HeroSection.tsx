"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(useGSAP);

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className={`w-4 h-4 flex-shrink-0 ${className}`}
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // All elements start invisible — GSAP sets initial state before first paint
      gsap.set(".hero-stagger", { opacity: 0, y: 32 });
      gsap.set(".hero-bento", { opacity: 0, scale: 0.97 });

      // Stagger fade-up for the left column elements
      gsap.to(".hero-stagger", {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.1,
      });

      // Dashboard bento fades in slightly after the text
      gsap.to(".hero-bento", {
        opacity: 1,
        scale: 1,
        duration: 0.9,
        ease: "power2.out",
        delay: 0.5,
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="pt-20 pb-14 md:pt-28 md:pb-20"
      id="hero"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left column — each child gets hero-stagger class */}
          <div>
            <div className="hero-stagger inline-flex items-center gap-2 bg-[#272A2E] border border-[#2E3237] rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#C16B45] animate-pulse flex-shrink-0" aria-hidden="true" />
              <span
                className="text-[#F2F0E9]/70 text-xs"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Gestão em camadas para cafeterias
              </span>
            </div>

            <h1
              className="hero-stagger text-[#F2F0E9] text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Sem planilha.<br />
              Sem <em className="text-[#C16B45] italic">feeling.</em><br />
              Sem fim de mês<br />
              surpresa.
            </h1>

            <p
              className="hero-stagger text-[#F2F0E9]/70 text-lg leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Quatro camadas de gestão para que cada decisão da sua cafeteria seja tomada com dado — não com impressão.
            </p>

            <div className="hero-stagger flex flex-wrap gap-3 mb-6">
              <Button size="lg" asChild>
                <a href="https://metodoestrato.com/criar-conta" style={{ fontFamily: "var(--font-sans)" }}>
                  Começar 14 dias grátis →
                </a>
              </Button>
              <Button size="lg" variant="ghost" asChild>
                <a href="#como-funciona" style={{ fontFamily: "var(--font-sans)" }}>
                  Ver como funciona
                </a>
              </Button>
            </div>

            <div className="hero-stagger flex flex-wrap gap-4">
              {["Sem cartão de crédito", "Cancele quando quiser", "Dados protegidos — LGPD"].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 text-[#F2F0E9]/50 text-sm"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <CheckIcon className="text-[#C16B45]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Bento Box Dashboard (proporção 4:3) */}
          <div
            className="hero-bento w-full"
            role="img"
            aria-label="Ilustração do painel do Método Estrato mostrando faturamento, CMV, ticket médio e um insight da Estela"
          >
            <div className="relative" style={{ aspectRatio: "4/3" }}>
              {/* Glow ambiental */}
              <div
                className="absolute inset-0 rounded-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(193,107,69,0.12) 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />

              {/* Bento grid — 3 colunas × 2 linhas */}
              <div className="relative h-full grid grid-cols-3 grid-rows-2 gap-2.5 p-1">

                {/* Tile 1 — KPI Faturamento (col 1-2, row 1) */}
                <Card className="col-span-2 row-span-1 bg-[#1F2124]/80 backdrop-blur-md border-[#2E3237]/60 flex flex-col justify-between p-4">
                  <div>
                    <div
                      className="text-[#C16B45] text-[9px] font-semibold tracking-widest uppercase mb-2"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      CAMADA 03 · RESULTADO
                    </div>
                    <div
                      className="text-[#F2F0E9]/50 text-xs mb-0.5"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      Faturamento — jun/2026
                    </div>
                    <div
                      className="text-[#F2F0E9] text-2xl font-bold tabular-nums"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      R$ 32.480
                    </div>
                  </div>
                  <svg viewBox="0 0 240 40" fill="none" aria-hidden="true" className="w-full mt-2">
                    <defs>
                      <linearGradient id="bGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C16B45" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#C16B45" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0 38 Q30 30,60 26 T120 18 T180 10 T240 6 L240 40 L0 40Z" fill="url(#bGrad)" />
                    <path d="M0 38 Q30 30,60 26 T120 18 T180 10 T240 6" stroke="#C16B45" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    <circle cx="240" cy="6" r="3" fill="#C16B45" />
                  </svg>
                  <div
                    className="text-[#6B9C7A] text-[10px] font-semibold mt-1"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    ↑ 8% da meta
                  </div>
                </Card>

                {/* Tile 2 — CMV (col 3, row 1) */}
                <Card className="col-span-1 row-span-1 bg-[#272A2E]/70 backdrop-blur-md border-[#2E3237]/60 flex flex-col justify-center p-4">
                  <div
                    className="text-[#F2F0E9]/50 text-[9px] uppercase tracking-wider mb-2"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    CMV Médio
                  </div>
                  <div
                    className="text-[#F2F0E9] text-xl font-bold tabular-nums"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    29,4%
                  </div>
                  <div
                    className="text-[#4CAF80] text-[9px] font-semibold mt-1"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    ↓ meta &lt; 31%
                  </div>
                </Card>

                {/* Tile 3 — Ticket Médio (col 1, row 2) */}
                <Card className="col-span-1 row-span-1 bg-[#272A2E]/70 backdrop-blur-md border-[#C16B45]/20 flex flex-col justify-center p-4">
                  <div
                    className="text-[#F2F0E9]/50 text-[9px] uppercase tracking-wider mb-2"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Ticket Médio
                  </div>
                  <div
                    className="text-[#F2F0E9] text-xl font-bold tabular-nums"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    R$ 26,90
                  </div>
                  <div
                    className="text-[#C16B45] text-[9px] font-semibold mt-1"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    ↑ vs mês anterior
                  </div>
                </Card>

                {/* Tile 4 — Estela insight (col 2-3, row 2) */}
                <Card className="col-span-2 row-span-1 bg-[#1F2124]/80 backdrop-blur-md border-[#2E3237]/60 flex flex-col justify-between p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      style={{ width:18, height:18, minWidth:18, borderRadius:'50%', background:'#C16B45', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontFamily:"'DM Serif Display', serif", fontSize:4, letterSpacing:'-0.02em', color:'#F2F0E9', paddingTop:'0.1em' }}
                      aria-hidden="true"
                    >
                      Estela
                    </span>
                    <span
                      className="text-[#C16B45] text-[9px] font-semibold tracking-widest uppercase"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      Estela
                    </span>
                    <span
                      className="text-[#F2F0E9]/40 text-[9px]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      · insight semanal
                    </span>
                  </div>
                  <p
                    className="text-[#F2F0E9]/70 text-[10px] leading-relaxed flex-1"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    CMV do espresso subiu 4% no período. Revise o fornecedor de grãos antes do pedido desta semana.
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <div
                        className="text-[#F2F0E9]/40 text-[9px] uppercase tracking-wider"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        ★ Eng. de cardápio
                      </div>
                      <div
                        className="text-[#C16B45] text-[10px] font-semibold"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        Cappuccino — Estrela
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className="text-[#F2F0E9]/40 text-[9px]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        Margem Op.
                      </div>
                      <div
                        className="text-[#4CAF80] text-sm font-bold"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        18,2%
                      </div>
                    </div>
                  </div>
                </Card>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
