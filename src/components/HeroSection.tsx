import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const kpis = [
  { label: "Faturamento", value: "R$ 32.480", sub: "↑ 8% da meta", green: true, span: "col-span-2" },
  { label: "CMV Médio", value: "29,4%", sub: "↓ abaixo da meta", green: true },
  { label: "Ticket Médio", value: "R$ 26,90", sub: "↑ vs mês anterior", green: false },
  { label: "Margem Op.", value: "18,2%", sub: "meta: 15,0% ✓", green: true },
];

export default function HeroSection() {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden" id="hero">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#C16B4515_0%,_transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* ── Left: Copy ── */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#C16B45]/30 bg-[#C16B45]/10 text-[#C16B45] text-xs font-mono tracking-widest uppercase mb-6 reveal visible">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C16B45] animate-pulse" aria-hidden="true" />
              Gestão em camadas para cafeterias
            </div>

            <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] text-[#F2F0E9] mb-6 reveal reveal-d1 visible">
              Sem planilha.<br />
              Sem <em className="text-[#C16B45]" style={{ fontStyle: "italic" }}>feeling.</em><br />
              Sem fim de mês<br />
              surpresa.
            </h1>

            <p className="text-[#8B8A85] text-lg leading-relaxed mb-8 reveal reveal-d2 visible">
              Quatro camadas de gestão para que cada decisão da sua cafeteria seja tomada com dado — não com impressão.
            </p>

            <div className="flex flex-wrap gap-3 mb-8 reveal reveal-d3 visible">
              <Button asChild size="lg">
                <a href="https://metodoestrato.com/criar-conta">Começar 14 dias grátis →</a>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <a href="#como-funciona">Ver como funciona</a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-[#8B8A85] reveal reveal-d3 visible">
              {["Sem cartão de crédito", "Cancele quando quiser", "Dados protegidos — LGPD"].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C16B45" strokeWidth="2.5" className="w-3.5 h-3.5" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* ── Right: Bento Box Dashboard ── */}
          <div
            className="reveal reveal-d2 visible"
            role="img"
            aria-label="Ilustração do painel do Método Estrato mostrando faturamento, CMV, ticket médio e um insight da Estela"
          >
            {/* Outer chrome / window bar */}
            <div className="rounded-2xl border border-[#2E3237] bg-[#1F2124]/80 backdrop-blur-xl shadow-2xl overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#2E3237]" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#28C840]" />
                <span className="ml-auto font-mono text-[#8B8A85] text-[10px] tracking-wider">
                  CAMADA 03 · RESULTADO · junho 2026
                </span>
              </div>

              {/* Bento grid */}
              <div className="p-3 grid grid-cols-3 grid-rows-[auto_auto_auto] gap-2">

                {/* KPI grande — Faturamento (col-span-2) */}
                <Card className="col-span-2 bg-[#272A2E]/70 backdrop-blur-sm border-[#2E3237] p-4">
                  <p className="text-[#8B8A85] text-[10px] font-mono uppercase tracking-widest mb-1">Faturamento</p>
                  <p className="text-[#F2F0E9] font-mono font-bold text-2xl">R$ 32.480</p>
                  <p className="text-[#4CAF6E] font-mono text-[10px] mt-0.5">↑ 8% acima da meta</p>
                  {/* Mini sparkline */}
                  <svg viewBox="0 0 120 30" fill="none" className="w-full mt-2 h-6" aria-hidden="true">
                    <defs>
                      <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C16B45" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#C16B45" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0 25 Q15 20,30 18 T60 12 T90 8 T120 4 L120 30 L0 30Z" fill="url(#sg)" />
                    <path d="M0 25 Q15 20,30 18 T60 12 T90 8 T120 4" stroke="#C16B45" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="120" cy="4" r="2.5" fill="#C16B45" />
                  </svg>
                </Card>

                {/* CMV — col-span-1 */}
                <Card className="bg-[#272A2E]/70 backdrop-blur-sm border-[#2E3237] p-4">
                  <p className="text-[#8B8A85] text-[10px] font-mono uppercase tracking-widest mb-1">CMV Médio</p>
                  <p className="text-[#F2F0E9] font-mono font-bold text-xl">29,4%</p>
                  <p className="text-[#4CAF6E] font-mono text-[10px] mt-0.5">↓ meta ✓</p>
                </Card>

                {/* Ticket Médio */}
                <Card className="bg-[#272A2E]/70 backdrop-blur-sm border-[#2E3237] p-4">
                  <p className="text-[#8B8A85] text-[10px] font-mono uppercase tracking-widest mb-1">Ticket Médio</p>
                  <p className="text-[#F2F0E9] font-mono font-bold text-xl">R$ 26,90</p>
                  <p className="text-[#C16B45] font-mono text-[10px] mt-0.5">↑ vs anterior</p>
                </Card>

                {/* Margem Op. */}
                <Card className="bg-[#272A2E]/70 backdrop-blur-sm border-[#2E3237] p-4">
                  <p className="text-[#8B8A85] text-[10px] font-mono uppercase tracking-widest mb-1">Margem Op.</p>
                  <p className="text-[#F2F0E9] font-mono font-bold text-xl">18,2%</p>
                  <p className="text-[#4CAF6E] font-mono text-[10px] mt-0.5">meta 15% ✓</p>
                </Card>

                {/* Eng. de cardápio — estrela */}
                <Card className="bg-[#C16B45]/10 border-[#C16B45]/25 backdrop-blur-sm p-4">
                  <p className="text-[#C16B45] text-[10px] font-mono uppercase tracking-widest mb-1">★ Estrela</p>
                  <p className="text-[#F2F0E9] text-sm font-semibold">Cappuccino</p>
                  <p className="text-[#8B8A85] text-[10px] mt-1">Eng. de cardápio</p>
                </Card>

                {/* Estela IA insight — col-span-3 */}
                <Card className="col-span-3 bg-[#272A2E]/80 backdrop-blur-sm border-[#2E3237] p-4">
                  <div className="flex gap-3 items-start">
                    <span className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#C16B45]/20 text-[#C16B45] font-mono font-bold text-xs">
                      E
                    </span>
                    <div>
                      <p className="text-[#C16B45] text-[10px] font-mono uppercase tracking-widest mb-1">Estela IA</p>
                      <p className="text-[#8B8A85] text-xs leading-relaxed">
                        CMV do espresso subiu 4% no período. Revise o fornecedor de grãos.
                      </p>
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
