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

          {/* Right — Dashboard mockup fiel ao SaaS */}
          <div
            className="hero-bento w-full"
            role="img"
            aria-label="Painel do Método Estrato mostrando faturamento, CMV, ticket médio, margem operacional e gráficos"
          >
            {/* Ambient glow */}
            <div className="relative" style={{ aspectRatio: "16/11" }}>
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(193,107,69,0.10) 0%, transparent 70%)" }}
                aria-hidden="true"
              />

              {/* Window chrome */}
              <div className="relative h-full flex flex-col rounded-xl overflow-hidden border border-[#2E3237]/80" style={{ background: '#16181B' }}>
                {/* Chrome bar */}
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[#2E3237]/60 flex-shrink-0" style={{ background: '#1A1C20' }}>
                  <span className="w-2 h-2 rounded-full bg-[#FF5F57]" aria-hidden="true"/>
                  <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" aria-hidden="true"/>
                  <span className="w-2 h-2 rounded-full bg-[#28C840]" aria-hidden="true"/>
                  <span className="mx-auto px-6 py-0.5 rounded text-[7px] text-[#F2F0E9]/25" style={{ fontFamily: 'monospace', background: '#22252A' }}>
                    app.metodoestrato.com
                  </span>
                </div>

                {/* App body */}
                <div className="flex flex-1 min-h-0 overflow-hidden">

                  {/* Sidebar */}
                  <div className="flex-shrink-0 flex flex-col border-r border-[#2E3237]/60 py-2 px-2" style={{ width: 72, background: '#1A1C20' }}>
                    {/* Logo mark */}
                    <div className="mb-3 px-1">
                      <div className="text-[#C16B45] font-bold leading-none" style={{ fontFamily: "'DM Serif Display', serif", fontSize: 9 }}>ME</div>
                      <div className="text-[#F2F0E9]/30 leading-none mt-0.5" style={{ fontFamily: 'monospace', fontSize: 5 }}>MÉTODO</div>
                    </div>
                    {/* Nav items */}
                    {[
                      { label: 'Operacional', active: false },
                      { label: 'Financeiro', active: false },
                      { label: 'Resultado', active: true },
                      { label: 'Crescimento', active: false },
                    ].map(({ label, active }) => (
                      <div
                        key={label}
                        className="mb-0.5 px-1.5 py-1 rounded-sm text-[7px] leading-tight"
                        style={{
                          fontFamily: 'monospace',
                          color: active ? '#C16B45' : 'rgba(242,240,233,0.35)',
                          background: active ? 'rgba(193,107,69,0.08)' : 'transparent',
                          borderLeft: active ? '2px solid #C16B45' : '2px solid transparent',
                        }}
                      >
                        {label}
                      </div>
                    ))}
                    <div className="mt-auto px-1.5 py-1 text-[7px] leading-tight" style={{ fontFamily: 'monospace', color: 'rgba(242,240,233,0.2)' }}>
                      GUIA
                    </div>
                  </div>

                  {/* Main content */}
                  <div className="flex-1 min-w-0 flex flex-col overflow-hidden" style={{ background: '#1F2124' }}>

                    {/* Topbar */}
                    <div className="flex items-center justify-between px-3 py-2 border-b border-[#2E3237]/40 flex-shrink-0">
                      <div>
                        <div className="text-[#F2F0E9] leading-tight" style={{ fontFamily: "'DM Serif Display', serif", fontSize: 11 }}>Dashboard</div>
                        <div className="text-[#F2F0E9]/40 leading-tight" style={{ fontFamily: 'monospace', fontSize: 7 }}>Café Teste</div>
                      </div>
                      <div className="px-2 py-0.5 rounded text-[7px] text-[#F2F0E9]/40 border border-[#2E3237]/60" style={{ fontFamily: 'monospace', background: '#272A2E' }}>
                        jun/2026
                      </div>
                    </div>

                    {/* KPI strip */}
                    <div className="grid grid-cols-4 gap-1.5 px-2 pt-2 pb-1 flex-shrink-0">
                      {[
                        { label: 'FATURAMENTO', value: 'R$ 47.890,00', sub: '↑ 92% da meta', subColor: '#7CB87C', border: '#C16B45' },
                        { label: 'CMV MÉDIO', value: '2.6%', sub: '↓ +27.4% · vs meta', subColor: '#C16B45', border: '#E8A838' },
                        { label: 'TICKET MÉDIO', value: 'R$ 34,50', sub: '↑ vs mês anterior', subColor: '#7CB87C', border: '#6B9EC1' },
                        { label: 'MARGEM OP.', value: '74.2%', sub: '↑ meta: 15.0%', subColor: '#7CB87C', border: '#7CB87C' },
                      ].map(({ label, value, sub, subColor, border }) => (
                        <div
                          key={label}
                          className="rounded p-1.5 flex flex-col gap-0.5"
                          style={{ background: '#272A2E', borderTop: `2px solid ${border}` }}
                        >
                          <span className="leading-none" style={{ fontFamily: 'monospace', fontSize: 5.5, color: 'rgba(242,240,233,0.4)', letterSpacing: '0.04em' }}>{label}</span>
                          <span className="leading-none font-bold tabular-nums" style={{ fontFamily: 'monospace', fontSize: 8, color: '#F2F0E9' }}>{value}</span>
                          <span className="leading-none" style={{ fontFamily: 'monospace', fontSize: 5, color: subColor }}>{sub}</span>
                        </div>
                      ))}
                    </div>

                    {/* Charts row */}
                    <div className="flex gap-1.5 px-2 pb-2 flex-1 min-h-0">

                      {/* Bar chart card */}
                      <div className="flex flex-col rounded p-2 flex-1 min-w-0" style={{ background: '#272A2E' }}>
                        <div className="flex justify-between items-center mb-1 flex-shrink-0">
                          <span style={{ fontFamily: 'monospace', fontSize: 6.5, color: '#F2F0E9', fontWeight: 600 }}>Faturamento diário</span>
                          <span style={{ fontFamily: 'monospace', fontSize: 6, color: 'rgba(242,240,233,0.35)' }}>23 dias</span>
                        </div>
                        {/* Y-axis + bars */}
                        <div className="flex flex-1 min-h-0 gap-1">
                          <div className="flex flex-col justify-between items-end flex-shrink-0 pb-3" style={{ width: 18 }}>
                            {['R$2k','R$1k','R$0k'].map(l => (
                              <span key={l} style={{ fontFamily: 'monospace', fontSize: 5, color: 'rgba(242,240,233,0.25)' }}>{l}</span>
                            ))}
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col">
                            <svg viewBox="0 0 160 52" fill="none" aria-hidden="true" className="w-full flex-1">
                              <defs>
                                <filter id="lpNeonBar" x="-60%" y="-60%" width="220%" height="220%">
                                  <feGaussianBlur stdDeviation="2" result="blur"/>
                                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                                </filter>
                              </defs>
                              {/* Grid lines */}
                              <line x1="0" y1="1"  x2="160" y2="1"  stroke="rgba(255,255,255,0.05)" strokeWidth="0.4"/>
                              <line x1="0" y1="18" x2="160" y2="18" stroke="rgba(255,255,255,0.05)" strokeWidth="0.4"/>
                              <line x1="0" y1="35" x2="160" y2="35" stroke="rgba(255,255,255,0.05)" strokeWidth="0.4"/>
                              {/* Bars */}
                              <g fill="#C16B45" filter="url(#lpNeonBar)">
                                <rect x="2"   y="28" width="5" height="16" rx="1"/>
                                <rect x="9"   y="22" width="5" height="22" rx="1"/>
                                <rect x="16"  y="30" width="5" height="14" rx="1"/>
                                <rect x="23"  y="20" width="5" height="24" rx="1"/>
                                <rect x="30"  y="18" width="5" height="26" rx="1"/>
                                <rect x="37"  y="25" width="5" height="19" rx="1"/>
                                <rect x="44"  y="15" width="5" height="29" rx="1"/>
                                <rect x="51"  y="18" width="5" height="26" rx="1"/>
                                <rect x="58"  y="12" width="5" height="32" rx="1"/>
                                <rect x="65"  y="22" width="5" height="22" rx="1"/>
                                <rect x="72"  y="10" width="5" height="34" rx="1"/>
                                <rect x="79"  y="13" width="5" height="31" rx="1"/>
                                <rect x="86"  y="16" width="5" height="28" rx="1"/>
                                <rect x="93"  y="14" width="5" height="30" rx="1"/>
                                <rect x="100" y="20" width="5" height="24" rx="1"/>
                                <rect x="107" y="11" width="5" height="33" rx="1"/>
                                <rect x="114" y="15" width="5" height="29" rx="1"/>
                                <rect x="121" y="8"  width="5" height="36" rx="1"/>
                                <rect x="128" y="10" width="5" height="34" rx="1"/>
                                <rect x="135" y="6"  width="5" height="38" rx="1"/>
                                <rect x="142" y="4"  width="5" height="40" rx="1"/>
                                <rect x="149" y="3"  width="5" height="41" rx="1"/>
                                <rect x="156" y="2"  width="4" height="42" rx="1"/>
                              </g>
                              {/* X labels */}
                              <text x="2"   y="51" fill="rgba(255,255,255,0.2)" fontSize="4.5" fontFamily="monospace">01</text>
                              <text x="65"  y="51" fill="rgba(255,255,255,0.2)" fontSize="4.5" fontFamily="monospace">10</text>
                              <text x="128" y="51" fill="rgba(255,255,255,0.2)" fontSize="4.5" fontFamily="monospace">20</text>
                              <text x="152" y="51" fill="rgba(255,255,255,0.2)" fontSize="4.5" fontFamily="monospace">23</text>
                            </svg>
                          </div>
                        </div>
                      </div>

                      {/* Donut chart card */}
                      <div className="flex flex-col rounded p-2 flex-shrink-0" style={{ background: '#272A2E', width: 96 }}>
                        <div className="flex justify-between items-center mb-1.5 flex-shrink-0">
                          <span style={{ fontFamily: 'monospace', fontSize: 6.5, color: '#F2F0E9', fontWeight: 600 }}>Formas de pagamento</span>
                          <span style={{ fontFamily: 'monospace', fontSize: 6, color: 'rgba(242,240,233,0.35)' }}>no mês</span>
                        </div>
                        {/* Donut */}
                        <div className="flex-1 flex items-center justify-center" style={{ filter: 'drop-shadow(0 0 5px rgba(193,107,69,.6)) drop-shadow(0 0 12px rgba(193,107,69,.22))' }}>
                          <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#34373D" strokeWidth="9"/>
                            {/* PIX 39% */}
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#C16B45" strokeWidth="9"
                              strokeDasharray="49.0 76.5" strokeLinecap="butt"
                              transform="rotate(-90 28 28)"/>
                            {/* Crédito 22% */}
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#E8A838" strokeWidth="9"
                              strokeDasharray="27.6 97.9" strokeLinecap="butt" strokeDashoffset="-49.0"
                              transform="rotate(-90 28 28)"/>
                            {/* Débito 25% */}
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#6B9EC1" strokeWidth="9"
                              strokeDasharray="31.4 94.2" strokeLinecap="butt" strokeDashoffset="-76.6"
                              transform="rotate(-90 28 28)"/>
                            {/* Dinheiro 11% */}
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#7CB87C" strokeWidth="9"
                              strokeDasharray="13.8 111.7" strokeLinecap="butt" strokeDashoffset="-108.0"
                              transform="rotate(-90 28 28)"/>
                            <text x="28" y="31" textAnchor="middle" fill="#F2F0E9" fontFamily="monospace" fontSize="8" fontWeight="700">39%</text>
                          </svg>
                        </div>
                        {/* Legend */}
                        <div className="flex flex-col gap-1 mt-1">
                          {[['#C16B45','PIX','39%'],['#E8A838','Crédito','22%'],['#6B9EC1','Débito','25%'],['#7CB87C','Dinheiro','11%'],['#7C7972','Outros','3%']].map(([color, label, pct]) => (
                            <div key={label} className="flex items-center gap-1">
                              <span style={{ width: 5, height: 5, borderRadius: '50%', background: color, flexShrink: 0, display: 'inline-block' }}/>
                              <span style={{ fontFamily: 'monospace', fontSize: 5.5, color: 'rgba(242,240,233,0.45)', flex: 1 }}>{label}</span>
                              <span style={{ fontFamily: 'monospace', fontSize: 5.5, color: 'rgba(242,240,233,0.7)' }}>{pct}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Engenharia de Cardápio */}
                    <div className="mx-2 mb-2 rounded flex-shrink-0" style={{ background: '#272A2E' }}>
                      <div className="flex justify-between items-center px-2 py-1.5 border-b border-[#2E3237]/60">
                        <span style={{ fontFamily: 'monospace', fontSize: 7, color: '#F2F0E9', fontWeight: 600 }}>Engenharia de Cardápio</span>
                        <span style={{ fontFamily: 'monospace', fontSize: 6, color: 'rgba(242,240,233,0.35)' }}>14 itens</span>
                      </div>
                      <div className="grid grid-cols-3 gap-0">
                        {[
                          ['Latte Gelado 400ml','91.0%'],
                          ['Cold Brew 350ml','90.7%'],
                          ['Espresso','90.5%'],
                          ['Cappuccino 200ml','90.5%'],
                          ['Latte 300ml','89.3%'],
                          ['Chocolate Gelado','88.2%'],
                        ].map(([name, pct], i) => (
                          <div key={name} className="flex items-center gap-1 px-2 py-1" style={{ borderBottom: i < 3 ? '1px solid rgba(46,50,55,0.8)' : 'none', borderRight: (i + 1) % 3 !== 0 ? '1px solid rgba(46,50,55,0.8)' : 'none' }}>
                            <span style={{ fontFamily: 'monospace', fontSize: 6, color: 'rgba(242,240,233,0.7)', flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
                            <span className="px-1 py-0.5 rounded text-[5px] leading-none" style={{ fontFamily: 'monospace', color: '#C16B45', background: 'rgba(193,107,69,0.12)', border: '1px solid rgba(193,107,69,0.25)', flexShrink: 0 }}>Estrela</span>
                            <span style={{ fontFamily: 'monospace', fontSize: 6, color: '#7CB87C', flexShrink: 0, marginLeft: 2 }}>{pct}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
