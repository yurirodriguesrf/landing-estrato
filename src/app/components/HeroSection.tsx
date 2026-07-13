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
                  {/* Chart header */}
                  <div className="flex justify-between items-center mt-2 mb-1">
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'rgba(242,240,233,0.35)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Faturamento diário</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'rgba(242,240,233,0.2)' }}>30 dias</span>
                  </div>
                  <svg viewBox="0 0 240 44" fill="none" aria-hidden="true" className="w-full">
                    <defs>
                      <filter id="heroNeonBar" x="-60%" y="-60%" width="220%" height="220%">
                        <feGaussianBlur stdDeviation="2.5" result="blur"/>
                        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                      </filter>
                      <filter id="heroNeonBarHi" x="-80%" y="-80%" width="260%" height="260%">
                        <feGaussianBlur stdDeviation="5" result="blur"/>
                        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                      </filter>
                    </defs>
                    {/* Grid lines */}
                    <line x1="0" y1="8"  x2="240" y2="8"  stroke="rgba(255,255,255,0.05)" strokeWidth="0.4"/>
                    <line x1="0" y1="20" x2="240" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="0.4"/>
                    <line x1="0" y1="32" x2="240" y2="32" stroke="rgba(255,255,255,0.05)" strokeWidth="0.4"/>
                    {/* Bars */}
                    <g fill="#C16B45" filter="url(#heroNeonBar)">
                      <rect x="2"   y="22" width="7" height="18" rx="1.5"/>
                      <rect x="11"  y="19" width="7" height="21" rx="1.5"/>
                      <rect x="20"  y="26" width="7" height="14" rx="1.5"/>
                      <rect x="29"  y="17" width="7" height="23" rx="1.5"/>
                      <rect x="38"  y="15" width="7" height="25" rx="1.5"/>
                      <rect x="47"  y="23" width="7" height="17" rx="1.5"/>
                      <rect x="56"  y="13" width="7" height="27" rx="1.5"/>
                      <rect x="65"  y="16" width="7" height="24" rx="1.5"/>
                      <rect x="74"  y="12" width="7" height="28" rx="1.5"/>
                      <rect x="83"  y="20" width="7" height="20" rx="1.5"/>
                      <rect x="92"  y="9"  width="7" height="31" rx="1.5"/>
                      <rect x="101" y="11" width="7" height="29" rx="1.5"/>
                      <rect x="110" y="14" width="7" height="26" rx="1.5"/>
                      <rect x="119" y="13" width="7" height="27" rx="1.5"/>
                      <rect x="128" y="18" width="7" height="22" rx="1.5"/>
                      <rect x="137" y="10" width="7" height="30" rx="1.5"/>
                      <rect x="146" y="13" width="7" height="27" rx="1.5"/>
                      <rect x="155" y="7"  width="7" height="33" rx="1.5"/>
                      <rect x="164" y="9"  width="7" height="31" rx="1.5"/>
                      <rect x="173" y="11" width="7" height="29" rx="1.5"/>
                    </g>
                    {/* Last 2 bars — stronger neon */}
                    <g fill="#D97C52" filter="url(#heroNeonBarHi)">
                      <rect x="182" y="6" width="7" height="34" rx="1.5"/>
                      <rect x="191" y="4" width="7" height="36" rx="1.5"/>
                    </g>
                    {/* X labels */}
                    <text x="3"   y="43" fill="rgba(255,255,255,0.15)" fontSize="5.5" fontFamily="monospace">01</text>
                    <text x="83"  y="43" fill="rgba(255,255,255,0.15)" fontSize="5.5" fontFamily="monospace">10</text>
                    <text x="155" y="43" fill="rgba(255,255,255,0.15)" fontSize="5.5" fontFamily="monospace">20</text>
                    <text x="191" y="43" fill="rgba(255,255,255,0.15)" fontSize="5.5" fontFamily="monospace">30</text>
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

                {/* Tile 3 — Formas de pagamento / donut (col 1, row 2) */}
                <Card className="col-span-1 row-span-1 bg-[#272A2E]/70 backdrop-blur-md border-[#2E3237]/60 flex flex-col justify-between p-3">
                  <div
                    className="text-[#F2F0E9]/40 text-[8px] uppercase tracking-wider mb-1.5"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Formas de pagamento
                  </div>
                  <div className="flex items-center gap-2 flex-1">
                    {/* Donut SVG with neon */}
                    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true" style={{ flexShrink: 0, filter: 'drop-shadow(0 0 5px rgba(193,107,69,.65)) drop-shadow(0 0 12px rgba(193,107,69,.25))' }}>
                      <defs>
                        <filter id="donutNeon" x="-40%" y="-40%" width="180%" height="180%">
                          <feGaussianBlur stdDeviation="2.5" result="blur"/>
                          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                        </filter>
                      </defs>
                      {/* Track */}
                      <circle cx="26" cy="26" r="18" fill="none" stroke="#34373D" strokeWidth="9"/>
                      {/* PIX 39% — #C16B45 */}
                      <circle cx="26" cy="26" r="18" fill="none" stroke="#C16B45" strokeWidth="9"
                        strokeDasharray="44.2 69" strokeLinecap="butt"
                        transform="rotate(-90 26 26)" filter="url(#donutNeon)"/>
                      {/* Crédito 22% — #E8A838 */}
                      <circle cx="26" cy="26" r="18" fill="none" stroke="#E8A838" strokeWidth="9"
                        strokeDasharray="24.9 88.3" strokeLinecap="butt" strokeDashoffset="-44.2"
                        transform="rotate(-90 26 26)"/>
                      {/* Débito 25% — #6B9EC1 */}
                      <circle cx="26" cy="26" r="18" fill="none" stroke="#6B9EC1" strokeWidth="9"
                        strokeDasharray="28.3 84.9" strokeLinecap="butt" strokeDashoffset="-69.1"
                        transform="rotate(-90 26 26)"/>
                      {/* Dinheiro 11% — #7CB87C */}
                      <circle cx="26" cy="26" r="18" fill="none" stroke="#7CB87C" strokeWidth="9"
                        strokeDasharray="12.4 100.8" strokeLinecap="butt" strokeDashoffset="-97.4"
                        transform="rotate(-90 26 26)"/>
                      {/* Center label */}
                      <text x="26" y="29" textAnchor="middle" fill="#F2F0E9" fontFamily="monospace" fontSize="8" fontWeight="700">39%</text>
                    </svg>
                    {/* Legend */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, flex: 1, minWidth: 0 }}>
                      {[['#C16B45','PIX','39%'],['#E8A838','Crédito','22%'],['#6B9EC1','Débito','25%'],['#7CB87C','Dinheiro','11%']].map(([color, label, pct]) => (
                        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <span style={{ width: 6, height: 6, borderRadius: 1.5, background: color, flexShrink: 0 }}/>
                          <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(242,240,233,0.5)', flex: 1 }}>{label}</span>
                          <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(242,240,233,0.8)' }}>{pct}</span>
                        </div>
                      ))}
                    </div>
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
