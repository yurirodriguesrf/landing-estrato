export default function HeroSection() {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden" id="hero">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#C16B4515_0%,_transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left — Copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#C16B45]/30 bg-[#C16B45]/10 text-[#C16B45] text-xs font-mono tracking-widest uppercase mb-6 reveal visible">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C16B45] animate-pulse" aria-hidden="true" />
              Gestão em camadas para cafeterias
            </div>

            <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] text-[#F2F0E9] mb-6 reveal reveal-d1 visible">
              Sem planilha.<br />
              Sem <em className="italic text-[#C16B45] not-italic font-serif" style={{ fontStyle: "italic" }}>feeling.</em><br />
              Sem fim de mês<br />
              surpresa.
            </h1>

            <p className="text-[#8B8A85] text-lg leading-relaxed mb-8 reveal reveal-d2 visible">
              Quatro camadas de gestão para que cada decisão da sua cafeteria seja tomada com dado — não com impressão.
            </p>

            <div className="flex flex-wrap gap-3 mb-8 reveal reveal-d3 visible">
              <a
                href="https://metodoestrato.com/criar-conta"
                className="inline-flex items-center px-6 py-3.5 rounded bg-[#C16B45] hover:bg-[#A85A37] text-white font-semibold text-base transition-colors"
              >
                Começar 14 dias grátis →
              </a>
              <a
                href="#como-funciona"
                className="inline-flex items-center px-6 py-3.5 rounded border border-[#2E3237] text-[#F2F0E9] hover:border-[#C16B45]/50 font-medium text-base transition-colors"
              >
                Ver como funciona
              </a>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-[#8B8A85] reveal reveal-d3 visible">
              {[
                "Sem cartão de crédito",
                "Cancele quando quiser",
                "Dados protegidos — LGPD",
              ].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C16B45" strokeWidth="2.5" className="w-3.5 h-3.5" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Dashboard Mockup */}
          <div className="reveal reveal-d2 visible">
            <div
              className="rounded-xl border border-[#2E3237] bg-[#272A2E] overflow-hidden shadow-2xl"
              role="img"
              aria-label="Ilustração do painel do Método Estrato mostrando faturamento, CMV, ticket médio e um insight da Estela"
            >
              {/* Title bar */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#2E3237] bg-[#1F2124]" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#28C840]" />
              </div>

              <div className="p-5">
                <div className="text-[#C16B45] font-mono text-[10px] tracking-widest uppercase mb-1">
                  CAMADA 03 · RESULTADO
                </div>
                <div className="text-[#F2F0E9] font-medium text-sm mb-4">
                  Dashboard — junho de 2026
                </div>

                {/* KPI Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label: "Faturamento", value: "R$ 32.480", sub: "↑ 8% da meta", subColor: "#4CAF6E" },
                    { label: "CMV Médio", value: "29,4%", sub: "↓ abaixo da meta", subColor: "#4CAF6E" },
                    { label: "Ticket Médio", value: "R$ 26,90", sub: "↑ vs mês anterior", subColor: "#C16B45" },
                    { label: "Margem Op.", value: "18,2%", sub: "meta: 15,0% ✓", subColor: "#4CAF6E" },
                  ].map(({ label, value, sub, subColor }) => (
                    <div key={label} className="bg-[#1F2124] rounded-lg p-3">
                      <div className="text-[#8B8A85] text-[10px] mb-1">{label}</div>
                      <div className="text-[#F2F0E9] font-mono font-semibold text-base">{value}</div>
                      <div className="font-mono text-[10px] mt-0.5" style={{ color: subColor }}>{sub}</div>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div className="bg-[#1F2124] rounded-lg p-3 mb-3">
                  <svg viewBox="0 0 480 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-16">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C16B45" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#C16B45" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 65 Q 40 52, 80 46 T 160 32 T 240 40 T 320 22 T 400 14 T 480 10 L 480 80 L 0 80 Z"
                      fill="url(#chartGrad)"
                    />
                    <path
                      d="M0 65 Q 40 52, 80 46 T 160 32 T 240 40 T 320 22 T 400 14 T 480 10"
                      stroke="#C16B45"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <circle cx="480" cy="10" r="4" fill="#C16B45" />
                  </svg>
                </div>

                {/* Bottom row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#1F2124] rounded-lg p-3">
                    <div className="text-[#8B8A85] font-mono text-[10px] mb-1">Eng. de cardápio</div>
                    <div className="text-[#F2F0E9] text-sm font-medium">Cappuccino</div>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[#C16B45]/15 text-[#C16B45] font-mono text-[10px]">
                      ★ Estrela
                    </span>
                  </div>
                  <div className="bg-[#1F2124] rounded-lg p-3">
                    <div className="text-[#8B8A85] font-mono text-[10px] mb-1.5">Estela IA</div>
                    <div className="flex gap-2 items-start">
                      <span className="shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C16B45]/20 text-[#C16B45] text-[9px] font-mono font-semibold">E</span>
                      <p className="text-[#8B8A85] text-[10px] leading-relaxed">
                        CMV do espresso subiu 4% no período. Revise o fornecedor de grãos.
                      </p>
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
