"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, Percent, Receipt, PieChart, Target } from "lucide-react";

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
                Inteligência de gestão para cafeterias
              </span>
            </div>

            <h1
              className="hero-stagger text-[#F2F0E9] text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Sem achismo.<br />
              Sem <em className="text-[#C16B45] italic">feeling.</em><br />
              Só dados que viram decisão.
            </h1>

            <p
              className="hero-stagger text-[#F2F0E9]/70 text-lg leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              O Método Estrato transforma o movimento do dia a dia em inteligência de gestão — para você saber exatamente onde está perdendo dinheiro, o que está funcionando e qual é o próximo passo.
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

              {/* Panel — sem chrome, sem sidebar, sem topbar */}
              <div className="relative h-full flex flex-col rounded-xl overflow-hidden border border-[#2E3237]/80" style={{ background: '#1F2124' }}>
                <div className="flex-1 min-w-0 flex flex-col overflow-hidden">

                    {/* KPI strip */}
                    <div className="grid grid-cols-5 gap-1.5 px-3 pt-3 pb-2 flex-shrink-0">
                      {[
                        { icon: Wallet, label: 'FATURAMENTO', value: 'R$ 33.255,00', note: '66.5% da meta', accent: '#C16B45' },
                        { icon: Percent, label: 'CMV MÉDIO', value: '2.6%', note: 'Meta: 30.0%', accent: '#E8A838', pill: '+27.4%' },
                        { icon: Receipt, label: 'TICKET MÉDIO', value: 'R$ 28,09', note: 'Sem mês anterior', accent: '#5B8CDB' },
                        { icon: PieChart, label: 'MARGEM OP.', value: '61.6%', note: 'Meta: 15.0%', accent: '#7CB87C' },
                        { icon: Target, label: 'PROJ. MÊS', value: 'R$ 41.236,20', note: '82.5% da meta', accent: '#E8A838' },
                      ].map(({ icon: Icon, label, value, note, accent, pill }) => (
                        <div
                          key={label}
                          className="rounded p-1.5 flex flex-col gap-1 min-w-0"
                          style={{ background: '#272A2E' }}
                        >
                          <div className="flex items-start justify-between gap-1">
                            <span
                              className="flex items-center justify-center flex-shrink-0 rounded-[3px]"
                              style={{ width: 13, height: 13, background: `${accent}1F`, border: `1px solid ${accent}38`, color: accent }}
                            >
                              <Icon style={{ width: 8, height: 8 }} strokeWidth={2.5} />
                            </span>
                            {pill && (
                              <span
                                className="leading-none whitespace-nowrap"
                                style={{ fontFamily: 'monospace', fontSize: 5, color: '#E05C5C', background: 'rgba(224,92,92,0.15)', borderRadius: 999, padding: '1.5px 3px' }}
                              >
                                ↓{pill}
                              </span>
                            )}
                          </div>
                          <span className="leading-none whitespace-nowrap" style={{ fontFamily: 'monospace', fontSize: 5.5, color: 'rgba(242,240,233,0.4)', letterSpacing: '0.03em' }}>{label}</span>
                          <span className="leading-none font-bold tabular-nums whitespace-nowrap" style={{ fontFamily: 'monospace', fontSize: 8.5, color: '#F2F0E9' }}>{value}</span>
                          <span className="leading-none whitespace-nowrap" style={{ fontFamily: 'monospace', fontSize: 5, color: 'rgba(242,240,233,0.35)' }}>{note}</span>
                        </div>
                      ))}
                    </div>

                    {/* Charts row */}
                    <div className="flex gap-2 px-3 pb-2 flex-1 min-h-0">

                      {/* Revenue chart card */}
                      <div className="flex flex-col rounded p-2 flex-1 min-w-0" style={{ background: '#272A2E' }}>
                        <div className="flex justify-between items-start mb-1 flex-shrink-0 gap-1">
                          <div className="flex flex-col leading-none">
                            <span style={{ fontFamily: 'monospace', fontSize: 6.5, color: '#F2F0E9', fontWeight: 600 }}>Faturamento diário</span>
                            <span className="mt-1" style={{ fontFamily: 'monospace', fontSize: 5, color: 'rgba(242,240,233,0.35)' }}>23 dias com fechamento</span>
                          </div>
                          <span className="leading-none flex-shrink-0" style={{ fontFamily: 'monospace', fontSize: 6.5, color: '#F2F0E9' }}>R$ 33.255,00</span>
                        </div>
                        {/* Y-axis + smooth area chart */}
                        <div className="flex flex-1 min-h-0 gap-1">
                          <div className="flex flex-col justify-between items-end flex-shrink-0 pb-3" style={{ width: 12 }}>
                            {['2k','1k','0'].map(l => (
                              <span key={l} style={{ fontFamily: 'monospace', fontSize: 5, color: 'rgba(242,240,233,0.25)' }}>{l}</span>
                            ))}
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col">
                            <svg viewBox="0 0 160 52" fill="none" aria-hidden="true" className="w-full flex-1">
                              <defs>
                                <linearGradient id="lpRevenueArea" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#C16B45" stopOpacity="0.35"/>
                                  <stop offset="100%" stopColor="#C16B45" stopOpacity="0"/>
                                </linearGradient>
                              </defs>
                              {/* Grid lines */}
                              <line x1="0" y1="4"  x2="160" y2="4"  stroke="rgba(255,255,255,0.05)" strokeWidth="0.4"/>
                              <line x1="0" y1="22" x2="160" y2="22" stroke="rgba(255,255,255,0.05)" strokeWidth="0.4"/>
                              <line x1="0" y1="40" x2="160" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="0.4"/>
                              {/* Area + line */}
                              <path
                                d="M0,25.2 C3.5,21.9 5.4,19.5 9,19.5 C12.6,19.5 12.9,25.7 16,25.7 C19.1,25.7 21,23.5 24,22.4 C27,21.3 28.7,17 32,17 C35.3,17 36.2,13.5 39,13.5 C41.8,13.5 43,17.9 46,19.5 C49,21.1 51.2,25 54,25 C56.8,25 57.4,29.8 60,31.8 C62.6,33.8 65.5,34.3 68,34.3 C70.5,34.3 71.5,32.6 74,31.4 C76.5,30.2 78.4,29.5 81,29.5 C83.6,29.5 84.6,25.6 87,23.4 C89.4,21.2 91.6,18.7 94,17.8 C96.4,16.9 98.3,20.7 101,21.6 C103.7,22.5 106.4,25.6 109,27.4 C111.6,29.2 113.2,31.4 116,31.4 C118.8,31.4 119.7,27.6 122,25.2 C124.3,22.8 126.6,20.8 129,19.5 C131.4,18.2 133.6,17.3 136,17 C138.4,16.7 139.6,20.4 142,21.6 C144.4,22.8 147,24 149,24 C151,24 152.9,21.9 156,20.4 L160,19.5 L160,44 L0,44 Z"
                                fill="url(#lpRevenueArea)"
                              />
                              <path
                                d="M0,25.2 C3.5,21.9 5.4,19.5 9,19.5 C12.6,19.5 12.9,25.7 16,25.7 C19.1,25.7 21,23.5 24,22.4 C27,21.3 28.7,17 32,17 C35.3,17 36.2,13.5 39,13.5 C41.8,13.5 43,17.9 46,19.5 C49,21.1 51.2,25 54,25 C56.8,25 57.4,29.8 60,31.8 C62.6,33.8 65.5,34.3 68,34.3 C70.5,34.3 71.5,32.6 74,31.4 C76.5,30.2 78.4,29.5 81,29.5 C83.6,29.5 84.6,25.6 87,23.4 C89.4,21.2 91.6,18.7 94,17.8 C96.4,16.9 98.3,20.7 101,21.6 C103.7,22.5 106.4,25.6 109,27.4 C111.6,29.2 113.2,31.4 116,31.4 C118.8,31.4 119.7,27.6 122,25.2 C124.3,22.8 126.6,20.8 129,19.5 C131.4,18.2 133.6,17.3 136,17 C138.4,16.7 139.6,20.4 142,21.6 C144.4,22.8 147,24 149,24 C151,24 152.9,21.9 156,20.4 L160,19.5"
                                stroke="#C16B45" strokeWidth="1.4" strokeLinecap="round" fill="none"
                              />
                            </svg>
                            <div className="flex justify-between mt-0.5">
                              {['01','','','','','06','','','','','11','','','','','16','','','','','21',''].map((l, i) => (
                                <span key={i} style={{ fontFamily: 'monospace', fontSize: 4, color: 'rgba(255,255,255,0.2)', width: 6, textAlign: 'center' }}>{l}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Donut chart card */}
                      <div className="flex flex-col rounded p-2 flex-shrink-0 overflow-hidden" style={{ background: '#272A2E', width: 96 }}>
                        <div className="flex justify-between items-center mb-1.5 flex-shrink-0">
                          <span style={{ fontFamily: 'monospace', fontSize: 6.5, color: '#F2F0E9', fontWeight: 600 }}>Formas de pagamento</span>
                          <span style={{ fontFamily: 'monospace', fontSize: 6, color: 'rgba(242,240,233,0.35)' }}>no mês</span>
                        </div>
                        {/* Donut */}
                        <div className="flex-1 relative flex items-center justify-center" style={{ filter: 'drop-shadow(0 0 5px rgba(193,107,69,.6)) drop-shadow(0 0 12px rgba(193,107,69,.22))' }}>
                          <svg width="44" height="44" viewBox="0 0 56 56" fill="none" aria-hidden="true">
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#34373D" strokeWidth="9"/>
                            {/* PIX 39% — começa às 12h */}
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#C16B45" strokeWidth="9"
                              strokeDasharray="49.0 76.6" strokeLinecap="butt"
                              transform="rotate(-90 28 28)"/>
                            {/* Outros 3% */}
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#6B7280" strokeWidth="9"
                              strokeDasharray="3.8 121.9" strokeLinecap="butt" strokeDashoffset="-49.0"
                              transform="rotate(-90 28 28)"/>
                            {/* Dinheiro 11% */}
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#7DBF8E" strokeWidth="9"
                              strokeDasharray="13.8 111.9" strokeLinecap="butt" strokeDashoffset="-52.8"
                              transform="rotate(-90 28 28)"/>
                            {/* Débito 25% */}
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#7EB8C9" strokeWidth="9"
                              strokeDasharray="31.4 94.3" strokeLinecap="butt" strokeDashoffset="-66.6"
                              transform="rotate(-90 28 28)"/>
                            {/* Crédito 22% */}
                            <circle cx="28" cy="28" r="20" fill="none" stroke="#E8A838" strokeWidth="9"
                              strokeDasharray="27.6 98.1" strokeLinecap="butt" strokeDashoffset="-98.0"
                              transform="rotate(-90 28 28)"/>
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="leading-none" style={{ fontFamily: 'monospace', fontSize: 6.5, fontWeight: 700, color: '#F2F0E9' }}>33,3k</span>
                            <span className="leading-none mt-0.5" style={{ fontFamily: 'monospace', fontSize: 3.5, letterSpacing: '0.08em', color: 'rgba(242,240,233,0.4)' }}>TOTAL</span>
                          </div>
                        </div>
                        {/* Legend */}
                        <div className="hidden md:flex flex-col gap-1 mt-1">
                          {[['#C16B45','PIX','39%'],['#E8A838','Crédito','22%'],['#7EB8C9','Débito','25%'],['#7DBF8E','Dinheiro','11%'],['#6B7280','Outros','3%']].map(([color, label, pct]) => (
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
                    <div className="mx-3 mb-3 rounded flex-shrink-0" style={{ background: '#272A2E' }}>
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
    </section>
  );
}
