"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import FaqItem from "@/components/FaqItem";
import Modal from "@/components/Modal";

// ─── Icons ───────────────────────────────────────────────────────────────────

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className={className}>
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Home() {
  const [modal, setModal] = useState<"termos" | "privacidade" | null>(null);

  return (
    <>
      <Navbar />

      <main id="conteudo">
        {/* ═══ HERO ═══ */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
          {/* subtle background radial */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(193,107,69,0.07) 0%, transparent 70%)",
            }}
          />
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* copy */}
              <div>
                <div className="inline-flex items-center gap-2 bg-estrato-surface border border-estrato-border rounded-full px-4 py-1.5 mb-6">
                  <span className="w-2 h-2 rounded-full bg-estrato-terracota animate-pulse" aria-hidden="true" />
                  <span className="font-mono text-xs text-estrato-cream/70">Gestão em camadas para cafeterias</span>
                </div>

                <h1 className="font-serif text-5xl md:text-6xl leading-tight text-estrato-cream mb-6">
                  Sem planilha.<br />
                  Sem{" "}
                  <span className="italic text-estrato-terracota">feeling.</span>
                  <br />
                  Sem fim de mês<br />
                  surpresa.
                </h1>

                <p className="font-sans text-lg text-estrato-cream/60 mb-8 max-w-md leading-relaxed">
                  Quatro camadas de gestão para que cada decisão da sua cafeteria seja tomada com dado — não com impressão.
                </p>

                <div className="flex flex-wrap gap-3 mb-6">
                  <a
                    href="https://metodoestrato.com/criar-conta"
                    className="inline-flex items-center bg-estrato-terracota hover:bg-estrato-terracota/90 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
                  >
                    Começar 14 dias grátis →
                  </a>
                  <a
                    href="#como-funciona"
                    className="inline-flex items-center border border-estrato-border text-estrato-cream/70 hover:text-estrato-cream hover:border-estrato-cream/40 font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
                  >
                    Ver como funciona
                  </a>
                </div>

                <div className="flex flex-wrap gap-4">
                  {["Sem cartão de crédito", "Cancele quando quiser", "Dados protegidos — LGPD"].map((t) => (
                    <span key={t} className="flex items-center gap-1.5 text-xs text-estrato-cream/50 font-sans">
                      <CheckIcon className="w-3.5 h-3.5 text-estrato-terracota" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* mockup */}
              <div>
                <div
                  className="rounded-xl border border-estrato-border bg-estrato-surface overflow-hidden shadow-2xl"
                  role="img"
                  aria-label="Ilustração do painel do Método Estrato mostrando faturamento, CMV, ticket médio e um insight da Estela"
                >
                  {/* titlebar */}
                  <div className="flex items-center gap-1.5 px-4 py-3 border-b border-estrato-border bg-estrato-black/40" aria-hidden="true">
                    <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                    <span className="w-3 h-3 rounded-full bg-[#FFBC2E]" />
                    <span className="w-3 h-3 rounded-full bg-[#28C940]" />
                  </div>

                  <div className="p-5">
                    <div className="font-mono text-[10px] text-estrato-terracota uppercase tracking-widest mb-1">
                      CAMADA 03 · RESULTADO
                    </div>
                    <div className="font-sans text-sm font-semibold text-estrato-cream mb-4">
                      Dashboard — junho de 2026
                    </div>

                    {/* KPI grid */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {[
                        { label: "Faturamento", value: "R$ 32.480", sub: "↑ 8% da meta", color: "text-estrato-green-kpi" },
                        { label: "CMV Médio", value: "29,4%", sub: "↓ abaixo da meta", color: "text-estrato-green-kpi" },
                        { label: "Ticket Médio", value: "R$ 26,90", sub: "↑ vs mês anterior", color: "text-estrato-terracota" },
                        { label: "Margem Op.", value: "18,2%", sub: "meta: 15,0% ✓", color: "text-estrato-green-kpi" },
                      ].map((kpi) => (
                        <div key={kpi.label} className="bg-estrato-black/40 rounded-lg p-3">
                          <div className="font-sans text-[10px] text-estrato-cream/40 mb-1">{kpi.label}</div>
                          <div className="font-mono text-base font-semibold text-estrato-cream">{kpi.value}</div>
                          <div className={`font-mono text-[10px] mt-0.5 ${kpi.color}`}>{kpi.sub}</div>
                        </div>
                      ))}
                    </div>

                    {/* chart */}
                    <div className="rounded-lg overflow-hidden bg-estrato-black/20 mb-4" style={{ aspectRatio: "16/4" }}>
                      <svg viewBox="0 0 480 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
                        <defs>
                          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#C16B45" stopOpacity="0.32" />
                            <stop offset="100%" stopColor="#C16B45" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path d="M0 80 Q 40 65, 80 58 T 160 42 T 240 50 T 320 30 T 400 22 T 480 18 L 480 100 L 0 100 Z" fill="url(#chartGrad)" />
                        <path d="M0 80 Q 40 65, 80 58 T 160 42 T 240 50 T 320 30 T 400 22 T 480 18" stroke="#C16B45" strokeWidth="2" fill="none" strokeLinecap="round" />
                        <circle cx="480" cy="18" r="4" fill="#C16B45" />
                      </svg>
                    </div>

                    {/* bottom row */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-estrato-black/40 rounded-lg p-3">
                        <div className="font-mono text-[10px] text-estrato-cream/40 mb-1">Eng. de cardápio</div>
                        <div className="font-sans text-sm text-estrato-cream">Cappuccino</div>
                        <span className="font-mono text-[10px] text-estrato-terracota">★ Estrela</span>
                      </div>
                      <div className="bg-estrato-black/40 rounded-lg p-3">
                        <div className="font-mono text-[10px] text-estrato-cream/40 mb-1">Estela IA</div>
                        <div className="flex items-start gap-2 mt-1">
                          <span className="flex-shrink-0 font-mono text-[9px] bg-estrato-terracota/20 text-estrato-terracota px-1.5 py-0.5 rounded">
                            Estela
                          </span>
                          <p className="font-sans text-[10px] text-estrato-cream/60 leading-snug">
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

        {/* ═══ STATS BAR ═══ */}
        <section aria-label="Números do método" className="border-y border-estrato-border bg-estrato-surface">
          <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "14", label: "Dias grátis", suffix: "" },
              { value: "4", label: "Camadas de gestão", suffix: "" },
              { value: "3", label: "Por dia de fechamento", suffix: "min" },
              { value: "0", label: "Planilhas necessárias", suffix: "" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center">
                <div className="font-mono text-4xl font-semibold text-estrato-terracota">
                  {stat.value}
                  {stat.suffix && <span className="text-2xl ml-1">{stat.suffix}</span>}
                </div>
                <div className="font-sans text-xs text-estrato-cream/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ PROBLEMA ═══ */}
        <section className="py-20 md:py-28" id="problema">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-serif text-4xl md:text-5xl text-estrato-cream text-center mb-14">
              Faturamento alto não é<br />sinônimo de lucro.
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  num: "01",
                  q: "O cappuccino mais vendido pode ser o que mais te prejudica.",
                  t: "Sem CMV real por produto, você nunca vai saber. E quando souber, pode ser tarde.",
                },
                {
                  num: "02",
                  q: "O preço do insumo subiu. Você ainda não sabe o quanto isso custou.",
                  t: "Sem controle de custos em tempo real, o impacto de cada reajuste só aparece no prejuízo do mês.",
                },
                {
                  num: "03",
                  q: "Você descobre se bateu a meta só no dia 30.",
                  t: "Sem acompanhamento diário, o fim do mês é sempre surpresa. E surpresas, no caixa, raramente são boas.",
                },
              ].map((p) => (
                <div key={p.num} className="bg-estrato-surface border border-estrato-border rounded-xl p-7">
                  <span className="font-mono text-sm text-estrato-terracota mb-4 block">{p.num}</span>
                  <h3 className="font-serif text-xl text-estrato-cream mb-3">{p.q}</h3>
                  <p className="font-sans text-sm text-estrato-cream/50 leading-relaxed">{p.t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ COMO FUNCIONA ═══ */}
        <section className="py-20 md:py-28 bg-estrato-surface" id="como-funciona">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-serif text-4xl md:text-5xl text-estrato-cream text-center mb-14">
              Do cadastro ao primeiro CMV real<br />em poucos minutos.
            </h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { num: "1", title: "Crie sua conta", desc: "14 dias grátis, sem cartão. O guia de início te acompanha etapa por etapa." },
                { num: "2", title: "Cadastre produtos e custos", desc: "Fichas técnicas com insumos reais. O sistema calcula o CMV de cada item." },
                { num: "3", title: "Feche o dia em 3 minutos", desc: "Faturamento, formas de pagamento e pronto. O hábito que alimenta tudo." },
                { num: "4", title: "Receba a análise da Estela", desc: "Insight semanal no e-mail, laudo completo todo mês. Sem precisar ir buscar." },
              ].map((p, i) => (
                <div key={p.num} className="relative">
                  {i < 3 && (
                    <div className="hidden md:block absolute top-5 left-full w-full h-px bg-estrato-border" aria-hidden="true" />
                  )}
                  <div className="font-mono text-2xl text-estrato-terracota font-semibold mb-3">{p.num}</div>
                  <h3 className="font-serif text-lg text-estrato-cream mb-2">{p.title}</h3>
                  <p className="font-sans text-sm text-estrato-cream/50 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ CAMADAS ═══ */}
        <section className="py-20 md:py-28 bg-estrato-surface" id="camadas">
          <div className="max-w-6xl mx-auto px-6">
            <span className="font-mono text-xs text-estrato-terracota uppercase tracking-widest block mb-3">O método</span>
            <h2 className="font-serif text-4xl md:text-5xl text-estrato-cream mb-4">
              Gestão em Camadas.<br />Uma base para cada decisão.
            </h2>
            <p className="font-sans text-base text-estrato-cream/50 max-w-2xl mb-14 leading-relaxed">
              Não é possível analisar resultado sem controle financeiro. Não é possível controlar finanças sem conhecer a operação. O Método Estrato estrutura essa lógica em quatro camadas interdependentes.
            </p>

            <div className="relative space-y-0">
              {/* vertical connector */}
              <div className="absolute left-7 top-8 bottom-8 w-px bg-estrato-border hidden md:block" aria-hidden="true">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-16 bg-gradient-to-b from-estrato-terracota to-transparent animate-pulse" />
              </div>

              {[
                {
                  num: "01",
                  label: "CAMADA 01 · FUNDAÇÃO",
                  name: "Operacional",
                  desc: "A fundação de tudo. Sem conhecer o custo real de cada produto, qualquer análise financeira é imprecisa. Aqui o sistema aprende o que sua cafeteria produz e quanto cada item verdadeiramente custa.",
                  frase: '"Sem ficha técnica precisa, qualquer análise financeira é um palpite."',
                  tags: ["Fornecedores", "Insumos com histórico de custo", "Fichas técnicas", "Parâmetros de extração", "Produtos do cardápio"],
                },
                {
                  num: "02",
                  label: "CAMADA 02 · DISCIPLINA",
                  name: "Financeiro",
                  desc: "A disciplina que sustenta o negócio. Com base operacional sólida, o controle financeiro vira uma rotina de 3 minutos por dia.",
                  frase: '"O fechamento de 3 minutos por dia é o hábito que separa quem sobrevive de quem cresce."',
                  tags: ["Fechamento diário", "Formas de pagamento", "Despesas por categoria", "DRE gerencial", "Metas mensais"],
                },
                {
                  num: "03",
                  label: "CAMADA 03 · INTELIGÊNCIA",
                  name: "Resultado",
                  desc: "A inteligência que transforma dado em decisão. CMV real por produto, alertas automáticos e o laudo da Estela — a IA que lê os números e diz o que fazer.",
                  frase: '"O resultado não é só um número. É o diagnóstico que orienta o próximo movimento."',
                  tags: ["Dashboard de indicadores", "CMV real", "Alertas automáticos", "Laudo mensal Estela", "Insights semanais por e-mail"],
                },
                {
                  num: "04",
                  label: "CAMADA 04 · ESTRATÉGIA",
                  name: "Crescimento",
                  desc: 'A estratégia que só é possível com as três camadas anteriores funcionando. Quando operação, financeiro e resultado estão alinhados, a pergunta muda: não é mais “quanto sobrou?” — é “como crescer com sustentabilidade?”',
                  frase: '"Crescer sem base é construir sobre areia. Com as camadas alinhadas, escalar vira estratégia."',
                  tags: ["Plano de crescimento personalizado", "Reunião estratégica mensal", "Simulação de cenários", "Consultoria especializada"],
                },
              ].map((c) => (
                <div key={c.num} className="flex gap-8 md:gap-12 pb-12 last:pb-0">
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full border border-estrato-border bg-estrato-black flex items-center justify-center font-mono text-sm text-estrato-terracota z-10">
                      {c.num}
                    </div>
                  </div>
                  <div className="pt-3 pb-8 border-b border-estrato-border last:border-0 flex-1">
                    <div className="font-mono text-[10px] text-estrato-terracota uppercase tracking-widest mb-2">{c.label}</div>
                    <h3 className="font-serif text-3xl text-estrato-cream mb-3">{c.name}</h3>
                    <p className="font-sans text-sm text-estrato-cream/60 leading-relaxed mb-4">{c.desc}</p>
                    <p className="font-serif italic text-estrato-cream/40 text-sm mb-5">{c.frase}</p>
                    <div className="flex flex-wrap gap-2">
                      {c.tags.map((tag) => (
                        <span key={tag} className="font-mono text-[10px] text-estrato-cream/50 border border-estrato-border rounded-full px-3 py-1">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ MANIFESTO ═══ */}
        <section className="py-20 md:py-28 bg-estrato-black border-y border-estrato-border">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <span className="font-mono text-xs text-estrato-terracota uppercase tracking-widest block mb-6">
              Nos bastidores, todos os dias
            </span>
            <p className="font-serif text-3xl md:text-4xl text-estrato-cream/80 leading-snug">
              A gestão acontece depois que as luzes apagam e o caixa fecha.{" "}
              <em className="text-estrato-cream not-italic">É aí que o Método Estrato trabalha com você.</em>
            </p>
          </div>
        </section>

        {/* ═══ ESTELA ═══ */}
        <section className="py-20 md:py-28 bg-estrato-surface" id="estela">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-14 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-xs bg-estrato-terracota/20 text-estrato-terracota px-2 py-1 rounded">
                    Estela
                  </span>
                  <div>
                    <div className="font-sans text-sm font-semibold text-estrato-cream">Estela</div>
                    <div className="font-sans text-xs text-estrato-cream/40">Assistente de inteligência artificial</div>
                  </div>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl text-estrato-cream mb-5">
                  Análise que entende<br />de cafeteria.
                </h2>
                <p className="font-sans text-sm text-estrato-cream/60 leading-relaxed mb-4">
                  A Estela não é um chatbot genérico. Ela lê os dados reais do seu estabelecimento, cruzando as quatro camadas — operacional, financeiro, resultado e crescimento — para gerar insights que fazem sentido no contexto do seu negócio.
                </p>
                <p className="font-sans text-sm text-estrato-cream/60 leading-relaxed">
                  Toda semana, um insight direto no seu e-mail. Todo mês, um laudo completo com diagnóstico e recomendações. Sem precisar ir buscar — o dado vem até você.
                </p>
              </div>

              {/* email preview — aspect ratio 4:5 */}
              <div
                role="img"
                aria-label="Exemplo de e-mail semanal enviado pela Estela com resumo de faturamento e um alerta de CMV"
                className="rounded-xl border border-estrato-border bg-white overflow-hidden"
                style={{ aspectRatio: "4/5" }}
              >
                {/* email header */}
                <div className="bg-[#f6f6f6] border-b border-gray-200 px-5 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex-shrink-0 font-mono text-[10px] bg-[#C16B45]/20 text-[#C16B45] px-2 py-1 rounded">
                      Estela
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-gray-800">Estela · Método Estrato</div>
                      <div className="text-[10px] text-gray-400">naoresponda@metodoestrato.com</div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-gray-400">seg, 08:08</span>
                </div>
                <div className="px-5 py-4 bg-white flex-1">
                  <div className="text-sm font-semibold text-gray-800 mb-3">
                    Seu insight da semana — Café Aurora
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Boa semana, Pedro. Você faturou R$ 8.420 — 12% acima da semana anterior. Sexta foi seu melhor dia (R$ 1.680). O PIX representou 58% das vendas.
                  </p>
                  <div className="bg-[#FFF8F5] border border-[#C16B45]/30 rounded-lg p-3 mb-4">
                    <p className="text-xs text-gray-700 leading-relaxed">
                      ⚠ Atenção: sua ficha técnica do cappuccino 200ml está há 22 dias sem revisão. CMV teórico em 33,8%, acima da meta de 31%. A diferença equivale a R$ 142 de margem por semana.
                    </p>
                  </div>
                  <a
                    href="https://metodoestrato.com/criar-conta"
                    className="inline-block bg-[#C16B45] text-white text-xs font-semibold px-4 py-2 rounded"
                  >
                    Ver no painel →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ COMPARATIVO ═══ */}
        <section className="py-20 md:py-28" id="comparativo">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-serif text-4xl md:text-5xl text-estrato-cream text-center mb-3">
              O que muda com o Método Estrato.
            </h2>
            <p className="font-sans text-base text-estrato-cream/50 text-center mb-12">
              A diferença entre decidir com dado e decidir no escuro.
            </p>

            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {/* sem */}
              <div className="bg-estrato-surface border border-estrato-border rounded-xl p-7">
                <div className="flex items-center gap-2 mb-5 font-sans text-sm font-semibold text-estrato-cream/40">
                  <XIcon className="w-4 h-4" />
                  Sem Método Estrato
                </div>
                <ul className="space-y-3">
                  {[
                    "Planilha desatualizada — ou nenhum controle",
                    'CMV estimado "no olho"',
                    "Resultado só no fechamento do mês",
                    "Preço definido no feeling",
                    "Reajuste de insumo descoberto tarde",
                    "Crescimento na tentativa, sem plano",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-estrato-cream/50">
                      <XIcon className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-red-400/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* com */}
              <div className="bg-estrato-surface border border-estrato-terracota/30 rounded-xl p-7">
                <div className="flex items-center gap-2 mb-5 font-sans text-sm font-semibold text-estrato-terracota">
                  <CheckIcon className="w-4 h-4" />
                  Com Método Estrato
                </div>
                <ul className="space-y-3">
                  {[
                    "Fechamento diário em 3 minutos",
                    "CMV real, por produto, sempre atualizado",
                    "Dashboard com resultado em tempo real",
                    "Precificação com margem calculada",
                    "Alerta automático de variação de custo",
                    "Plano de crescimento com a Estela",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-estrato-cream/80">
                      <CheckIcon className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-estrato-terracota" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ SEGMENTOS ═══ */}
        <section className="py-20 md:py-28 bg-estrato-surface" id="segmentos">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-serif text-4xl md:text-5xl text-estrato-cream text-center mb-4">
              Nascido no café.<br />Feito para o balcão.
            </h2>
            <p className="font-sans text-base text-estrato-cream/50 text-center max-w-2xl mx-auto mb-12 leading-relaxed">
              O Método Estrato foi construído dentro da realidade das cafeterias — mas a lógica das camadas funciona para qualquer negócio de alimentação artesanal onde ficha técnica, CMV e margem decidem o jogo.
            </p>

            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
              {[
                {
                  name: "Cafeterias",
                  desc: "Do espresso ao método, cada extração com custo conhecido e margem calculada.",
                  tag: "Onde tudo começou",
                  highlight: true,
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                      <path d="M4 9h13a3 3 0 0 1 0 6h-1" />
                      <path d="M4 9v6a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V9" />
                      <path d="M8 2c-.5 1 0 1.5-1 3M12 2c-.5 1 0 1.5-1 3" />
                    </svg>
                  ),
                },
                {
                  name: "Padarias artesanais",
                  desc: "Fermentação longa, insumo caro, margem apertada. Cada grama de farinha tem que justificar o preço.",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                      <path d="M6 10c0-3.5 2.7-6 6-6s6 2.5 6 6" />
                      <path d="M4 10h16l-1.2 8.4a2 2 0 0 1-2 1.6H7.2a2 2 0 0 1-2-1.6L4 10Z" />
                      <path d="M9 14h6" />
                    </svg>
                  ),
                },
                {
                  name: "Docerias & confeitarias",
                  desc: "Fichas técnicas complexas e sazonalidade forte pedem controle de custo por receita.",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                      <path d="M12 3c1.5 0 2 1.2 2 2s-.7 1.6-.7 2.4c0 .6.4 1 1 1 .8 0 1.5-.6 2.2-.6 1 0 1.5.8 1.5 1.7 0 1-.7 1.5-1 2.5H7c-.3-1-1-1.5-1-2.5 0-.9.5-1.7 1.5-1.7.7 0 1.4.6 2.2.6.6 0 1-.4 1-1C10.7 8.6 10 8.2 10 7.2c0-.9.5-1.9 2-1.9Z" />
                      <path d="M5 12h14l-1 7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2l-1-7Z" />
                    </svg>
                  ),
                },
                {
                  name: "Bistrôs & brunch",
                  desc: "Cardápio enxuto e experiência premium exigem saber exatamente o que dá lucro.",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                      <path d="M7 3v7a2 2 0 0 0 2 2v9M7 3v9M9 3v9M17 3c-1.7 0-3 1.8-3 4s1 4 1 4v11" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <div
                  key={s.name}
                  className={`rounded-xl p-6 border ${
                    s.highlight
                      ? "border-estrato-terracota/40 bg-estrato-terracota/5"
                      : "border-estrato-border bg-estrato-black/20"
                  }`}
                >
                  <div className={`mb-4 ${s.highlight ? "text-estrato-terracota" : "text-estrato-cream/40"}`} aria-hidden="true">
                    {s.icon}
                  </div>
                  <h3 className="font-serif text-xl text-estrato-cream mb-2">{s.name}</h3>
                  <p className="font-sans text-xs text-estrato-cream/50 leading-relaxed">{s.desc}</p>
                  {s.tag && (
                    <span className="font-mono text-[10px] text-estrato-terracota block mt-3">{s.tag}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ PLANOS ═══ */}
        <section className="py-20 md:py-28" id="planos">
          <div className="max-w-6xl mx-auto px-6">
            {/* garantia */}
            <div className="max-w-2xl mx-auto text-center mb-16 bg-estrato-surface border border-estrato-border rounded-xl p-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-estrato-border mb-4" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l8 3v6c0 5-3.4 8.4-8 11-4.6-2.6-8-6-8-11V5l8-3z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <h2 className="font-serif text-3xl text-estrato-cream mb-3">Comece sem risco.</h2>
              <p className="font-sans text-sm text-estrato-cream/50 mb-6 leading-relaxed">
                Você só assina se enxergar valor real na operação do seu negócio. Sem burocracia para sair, sem multa, sem letra miúda.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {["14 dias grátis", "Sem cartão de crédito", "Cancele quando quiser", "Pagamento seguro via Asaas"].map((p) => (
                  <span key={p} className="flex items-center gap-1.5 text-xs text-estrato-cream/60">
                    <CheckIcon className="w-3.5 h-3.5 text-estrato-terracota" />
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl text-estrato-cream text-center mb-3">
              Escolha sua camada de entrada.
            </h2>
            <p className="font-sans text-base text-estrato-cream/50 text-center mb-12">
              Cada plano inclui tudo do anterior. Comece pela base — ou vá direto para onde a Estela entra em campo no primeiro mês.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  name: "Plus",
                  price: "197",
                  desc: "O controle que você precisa, sem o feeling.",
                  features: ["Dashboard financeiro", "CMV por produto", "Despesas e DRE", "Calculadora de precificação", "Produtos ilimitados", "1 usuário"],
                  highlight: false,
                },
                {
                  name: "Premium",
                  price: "447",
                  badge: "MAIS ESCOLHIDO",
                  desc: "Tudo do Plus com a Estela em campo.",
                  features: ["Tudo do Plus", "Laudo mensal da Estela (IA)", "Insights semanais por e-mail", "Alertas automáticos", "Metas e acompanhamento", "Até 3 usuários"],
                  highlight: true,
                },
                {
                  name: "Pro",
                  price: "797",
                  desc: "Para quem quer escalar com acompanhamento.",
                  features: ["Tudo do Premium", "Onboarding individual com consultor", "Revisão trimestral", "Até 5 usuários"],
                  highlight: false,
                },
                {
                  name: "Black",
                  price: "1.497",
                  desc: "Co-gestão estratégica contínua.",
                  features: ["Tudo do Pro", "Reunião estratégica mensal", "Plano de crescimento personalizado", "Análises de cenário sob demanda"],
                  highlight: false,
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`relative rounded-xl border p-6 flex flex-col ${
                    plan.highlight
                      ? "border-estrato-terracota bg-estrato-terracota/5"
                      : "border-estrato-border bg-estrato-surface"
                  }`}
                >
                  {plan.badge && (
                    <span className="font-mono text-[10px] text-estrato-terracota uppercase tracking-widest block mb-3">
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="font-serif text-2xl text-estrato-cream mb-1">{plan.name}</h3>
                  <div className="font-mono text-2xl font-semibold text-estrato-cream mb-1">
                    R$ <span>{plan.price}</span>
                    <span className="text-sm font-normal text-estrato-cream/40">/mês</span>
                  </div>
                  <p className="font-sans text-xs text-estrato-cream/50 mb-5">{plan.desc}</p>
                  <ul className="space-y-2 mb-6 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-estrato-cream/70">
                        <CheckIcon className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-estrato-terracota" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://metodoestrato.com/criar-conta"
                    className={`block text-center text-sm font-semibold py-2.5 rounded-lg transition-colors ${
                      plan.highlight
                        ? "bg-estrato-terracota hover:bg-estrato-terracota/90 text-white"
                        : "border border-estrato-border text-estrato-cream/70 hover:border-estrato-cream/40 hover:text-estrato-cream"
                    }`}
                  >
                    Começar grátis →
                  </a>
                </div>
              ))}
            </div>

            <p className="text-center font-mono text-xs text-estrato-cream/30 mt-8">
              14 dias de avaliação gratuita · Sem cartão de crédito · Cancele quando quiser
            </p>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="py-20 md:py-28 bg-estrato-surface" id="faq">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="font-serif text-4xl md:text-5xl text-estrato-cream text-center mb-3">Dúvidas comuns.</h2>
            <p className="font-sans text-sm text-estrato-cream/50 text-center mb-10">
              Se a sua não estiver aqui, escreva para{" "}
              <a href="mailto:contato@metodoestrato.com" className="text-estrato-terracota hover:underline">
                contato@metodoestrato.com
              </a>
              .
            </p>

            <div>
              <FaqItem
                question="Preciso ter experiência em gestão financeira para usar?"
                answer="Não. O Método Estrato foi desenhado para donos de cafeteria que não são financistas. O sistema guia você camada por camada, com linguagem clara e sem jargão. A Estela traduz os números em recomendações práticas — você toma a decisão, ela prepara o caminho."
              />
              <FaqItem
                question="Por que gestão em camadas? Não posso começar pelo resultado?"
                answer="Pode — mas o resultado sem base é um número sem contexto. Sem saber o custo real de cada produto (Camada 01) e sem controle financeiro diário (Camada 02), os indicadores de resultado são imprecisos. As camadas existem para que cada dado construa sobre o anterior. É assim que a gestão deixa de ser reativa e vira estratégica."
              />
              <FaqItem
                question="Funciona para cafeteria pequena, com pouco movimento?"
                answer="Especialmente para cafeterias pequenas. Quando o volume é baixo, cada ponto percentual de margem importa mais. O Método Estrato ajuda a identificar exatamente onde o dinheiro está indo — e onde ele poderia ficar. O fechamento diário leva 3 minutos, não importa o tamanho da operação."
              />
              <FaqItem
                question="O que é a Estela e como ela funciona?"
                answer="A Estela é a assistente de inteligência artificial do Método Estrato. Ela analisa os dados das quatro camadas — operacional, financeiro, resultado e crescimento — e transforma isso em insights semanais enviados por e-mail e um laudo mensal completo. Ela não é um chatbot: é uma analista de dados especializada em cafeterias que trabalha nos bastidores para você."
              />
              <FaqItem
                question="Não tenho cafeteria — funciona para o meu negócio?"
                answer="Se o seu negócio vive de produção artesanal com ficha técnica — padaria, doceria, confeitaria, bistrô, brunch — a lógica das camadas se aplica integralmente. O sistema foi construído dentro da realidade de cafeterias, mas o controle de insumos, CMV por produto e fechamento diário funciona da mesma forma para qualquer operação onde margem se decide no grama e no mililitro."
              />
              <FaqItem
                question="Meus dados estão seguros?"
                answer="Sim. Seus dados são armazenados com criptografia em trânsito e em repouso, em conformidade com a LGPD. Não vendemos nem compartilhamos seus dados com terceiros para fins comerciais. Os pagamentos são processados com segurança pelo Asaas — não armazenamos dados de cartão de crédito."
              />
              <FaqItem
                question="Posso cancelar quando quiser?"
                answer="Sim. Sem fidelidade, sem multa, sem burocracia. Você cancela direto no painel a qualquer momento. Acreditamos que, se o sistema entrega valor, você fica. Se não entrega, você não deveria ser obrigado a pagar por ele."
              />
            </div>
          </div>
        </section>

        {/* ═══ CTA FINAL ═══ */}
        <section className="py-24 md:py-32 bg-estrato-black">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl md:text-5xl text-estrato-cream mb-4">
              Construa a base.<br />Controle o resultado.<br />Cresça com estratégia.
            </h2>
            <p className="font-sans text-base text-estrato-cream/50 mb-8">
              14 dias grátis. Sem cartão. Sem planilha. Sem fim de mês surpresa.
            </p>
            <a
              href="https://metodoestrato.com/criar-conta"
              className="inline-flex items-center bg-estrato-terracota hover:bg-estrato-terracota/90 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-base"
            >
              Começar agora →
            </a>
          </div>
        </section>
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-estrato-surface border-t border-estrato-border">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <a href="#" aria-label="Método Estrato — página inicial" className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-semibold bg-estrato-terracota text-white px-1.5 py-0.5 rounded">ME</span>
              <span className="font-sans font-semibold text-estrato-cream text-sm">Método Estrato</span>
            </a>
            <p className="font-sans text-xs text-estrato-cream/30">Feito no Brasil, para quem vive de balcão.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setModal("termos")}
              className="font-sans text-xs text-estrato-cream/50 hover:text-estrato-cream transition-colors"
            >
              Termos de uso
            </button>
            <button
              onClick={() => setModal("privacidade")}
              className="font-sans text-xs text-estrato-cream/50 hover:text-estrato-cream transition-colors"
            >
              Política de privacidade
            </button>
            <a href="mailto:contato@metodoestrato.com" className="font-sans text-xs text-estrato-cream/50 hover:text-estrato-cream transition-colors">
              Contato
            </a>
            <a href="https://wa.me/5521920235398" target="_blank" rel="noopener noreferrer" className="font-sans text-xs text-estrato-cream/50 hover:text-estrato-cream transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="border-t border-estrato-border">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <p className="font-mono text-[10px] text-estrato-cream/20">
              © 2026 Método Estrato — Silverback Media Co. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* ═══ STICKY CTA mobile ═══ */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-estrato-surface/95 backdrop-blur border-t border-estrato-border px-4 py-3 flex items-center justify-between gap-4">
        <span className="font-sans text-xs text-estrato-cream/60 leading-tight">
          14 dias grátis<br />Sem cartão de crédito
        </span>
        <a
          href="https://metodoestrato.com/criar-conta"
          className="flex-shrink-0 bg-estrato-terracota hover:bg-estrato-terracota/90 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
        >
          Começar →
        </a>
      </div>

      {/* ═══ WHATSAPP FLOAT ═══ */}
      <a
        href="https://wa.me/5521920235398?text=Ol%C3%A1%21%20Tenho%20interesse%20no%20M%C3%A9todo%20Estrato."
        className="fixed bottom-20 right-4 md:bottom-6 z-40 flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg transition-colors"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a equipe pelo WhatsApp"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span>Falar com a equipe</span>
      </a>

      {/* ═══ MODALS ═══ */}
      <Modal
        id="modal-termos"
        title="Termos de Uso"
        eyebrow="Documento legal"
        date="Última atualização: julho de 2026"
        isOpen={modal === "termos"}
        onClose={() => setModal(null)}
      >
        <p>Ao criar uma conta e utilizar o Método Estrato, você concorda com os termos descritos neste documento. Leia com atenção.</p>
        <h2>1. Sobre o serviço</h2>
        <p>O Método Estrato é um sistema de gestão em camadas desenvolvido pela Silverback Media Co., voltado para cafeterias, docerias, padarias artesanais e negócios de alimentação. O sistema oferece controle operacional, financeiro, análise de resultados e ferramentas de crescimento.</p>
        <h2>2. Conta e acesso</h2>
        <p>Você é responsável pela segurança das suas credenciais de acesso. Não compartilhe sua senha. Caso identifique uso não autorizado da sua conta, entre em contato imediatamente pelo e-mail <a href="mailto:contato@metodoestrato.com">contato@metodoestrato.com</a>.</p>
        <h2>3. Planos e pagamento</h2>
        <p>O Método Estrato oferece um período de avaliação gratuita de 14 dias, sem necessidade de cartão de crédito. Após esse período, a continuidade do serviço está condicionada à assinatura de um dos planos disponíveis. Os valores vigentes são os exibidos na tela de assinatura no momento da contratação.</p>
        <p>Os pagamentos são processados com segurança pelo Asaas. Não armazenamos dados de cartão de crédito.</p>
        <h2>4. Cancelamento</h2>
        <p>Você pode cancelar sua assinatura a qualquer momento diretamente no painel, sem multa ou burocracia. O acesso permanece ativo até o fim do período já pago. Não há reembolso proporcional por dias não utilizados.</p>
        <h2>5. Dados e privacidade</h2>
        <p>O tratamento dos seus dados pessoais é regido pela nossa{" "}
          <button onClick={() => setModal("privacidade")} className="text-estrato-terracota underline">Política de Privacidade</button>.
          Não vendemos nem compartilhamos seus dados com terceiros para fins comerciais.</p>
        <h2>6. Limitação de responsabilidade</h2>
        <p>O Método Estrato é uma ferramenta de gestão e não substitui a orientação de um contador ou consultor financeiro. As análises geradas pela Estela (IA) são baseadas nos dados inseridos pelo usuário e têm caráter informativo.</p>
        <h2>7. Alterações nestes termos</h2>
        <p>Podemos atualizar estes termos periodicamente. Notificaremos usuários ativos sobre mudanças relevantes por e-mail com pelo menos 15 dias de antecedência.</p>
        <h2>8. Contato</h2>
        <p>Dúvidas sobre estes termos? Escreva para <a href="mailto:contato@metodoestrato.com">contato@metodoestrato.com</a>.</p>
      </Modal>

      <Modal
        id="modal-privacidade"
        title="Política de Privacidade"
        eyebrow="Documento legal"
        date="Última atualização: julho de 2026"
        isOpen={modal === "privacidade"}
        onClose={() => setModal(null)}
      >
        <p>Esta política descreve como a Silverback Media Co. coleta, usa e protege as informações pessoais dos usuários do Método Estrato, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018).</p>
        <h2>1. Dados que coletamos</h2>
        <ul>
          <li><strong>Dados de cadastro:</strong> nome, e-mail e senha.</li>
          <li><strong>Dados fiscais:</strong> CPF ou CNPJ, coletados apenas no momento da contratação de um plano pago, processados pelo Asaas.</li>
          <li><strong>Dados operacionais:</strong> produtos, insumos, fichas técnicas, fechamentos diários e demais informações inseridas por você no sistema.</li>
          <li><strong>Dados de uso:</strong> informações técnicas sobre como você utiliza o sistema (páginas acessadas, horários, dispositivo), usadas para melhorar a experiência.</li>
        </ul>
        <h2>2. Como usamos seus dados</h2>
        <ul>
          <li>Operar e melhorar o serviço.</li>
          <li>Gerar análises e insights da Estela (IA), baseados nos dados que você inseriu.</li>
          <li>Processar pagamentos e emitir cobranças, através do Asaas.</li>
          <li>Enviar comunicações sobre o serviço (insights semanais, laudos mensais, avisos importantes).</li>
        </ul>
        <h2>3. Compartilhamento de dados</h2>
        <p>Não vendemos seus dados. Compartilhamos informações apenas com:</p>
        <ul>
          <li><strong>Asaas:</strong> processamento de pagamentos.</li>
          <li><strong>Anthropic:</strong> processamento das análises da Estela, sem armazenamento permanente dos seus dados pela Anthropic.</li>
          <li><strong>Resend:</strong> envio de e-mails transacionais.</li>
        </ul>
        <h2>4. Armazenamento e segurança</h2>
        <p>Seus dados são armazenados em servidores seguros (Supabase/AWS). Utilizamos criptografia em trânsito (HTTPS) e em repouso. Realizamos backups periódicos para prevenir perda de informações.</p>
        <h2>5. Seus direitos (LGPD)</h2>
        <p>Você tem direito a confirmar a existência de tratamento dos seus dados, acessar, corrigir, eliminar ou solicitar a portabilidade dos seus dados. Para exercer qualquer um desses direitos, entre em contato por <a href="mailto:contato@metodoestrato.com">contato@metodoestrato.com</a>.</p>
        <h2>6. Cookies</h2>
        <p>Utilizamos cookies essenciais para o funcionamento do sistema (sessão de login). Não utilizamos cookies de rastreamento publicitário.</p>
        <h2>7. Retenção de dados</h2>
        <p>Seus dados operacionais são mantidos enquanto sua conta estiver ativa. Após o cancelamento, os dados são retidos por 90 dias e então eliminados, salvo obrigação legal em contrário.</p>
        <h2>8. Contato e DPO</h2>
        <p>Para questões relacionadas à privacidade dos seus dados, entre em contato pelo e-mail <a href="mailto:contato@metodoestrato.com">contato@metodoestrato.com</a>.</p>
      </Modal>
    </>
  );
}
