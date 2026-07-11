import Navbar from "./components/Navbar";
import StatsCounter from "./components/StatsCounter";
import FaqAccordion from "./components/FaqAccordion";
import StickyCtaMobile from "./components/StickyCtaMobile";
import FooterWithModals from "./components/FooterWithModals";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// ─── Shared helpers ───────────────────────────────────────────────────────────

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

function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={`w-4 h-4 flex-shrink-0 ${className}`}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block bg-[#2E3237] text-[#F2F0E9]/70 text-xs px-2.5 py-1 rounded"
      style={{ fontFamily: "var(--font-mono)" }}
    >
      {children}
    </span>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="hero-section pt-24 pb-20 md:pt-32 md:pb-28" id="hero">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#272A2E] border border-[#2E3237] rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#C16B45] animate-pulse flex-shrink-0" aria-hidden="true" />
              <span
                className="text-[#F2F0E9]/70 text-xs"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Gestão em camadas para cafeterias
              </span>
            </div>

            <h1
              className="text-[#F2F0E9] text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Sem planilha.<br />
              Sem <em className="text-[#C16B45] not-italic italic">feeling.</em><br />
              Sem fim de mês<br />
              surpresa.
            </h1>

            <p
              className="text-[#F2F0E9]/70 text-lg leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Quatro camadas de gestão para que cada decisão da sua cafeteria seja tomada com dado — não com impressão.
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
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

            <div className="flex flex-wrap gap-4">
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
            className="w-full"
            role="img"
            aria-label="Ilustração do painel do Método Estrato mostrando faturamento, CMV, ticket médio e um insight da Estela"
          >
            {/* Outer wrapper mantém proporção 4:3 */}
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
                  {/* Sparkline */}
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
                    className="text-[#4CAF80] text-[10px] font-semibold mt-1"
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
                      className="text-[9px] bg-[#C16B45] text-white px-1.5 py-0.5 rounded font-semibold flex-shrink-0"
                      style={{ fontFamily: "var(--font-mono)" }}
                      aria-hidden="true"
                    >
                      Estela
                    </span>
                    <span
                      className="text-[#F2F0E9]/40 text-[9px]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      IA · insight semanal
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

// ─── Problema ─────────────────────────────────────────────────────────────────

function Problema() {
  const cards = [
    {
      num: "01",
      question: "O cappuccino mais vendido pode ser o que mais te prejudica.",
      text: "Sem CMV real por produto, você nunca vai saber. E quando souber, pode ser tarde.",
    },
    {
      num: "02",
      question: "O preço do insumo subiu. Você ainda não sabe o quanto isso custou.",
      text: "Sem controle de custos em tempo real, o impacto de cada reajuste só aparece no prejuízo do mês.",
    },
    {
      num: "03",
      question: "Você descobre se bateu a meta só no dia 30.",
      text: "Sem acompanhamento diário, o fim do mês é sempre surpresa. E surpresas, no caixa, raramente são boas.",
    },
  ];

  return (
    <section className="py-20 md:py-28" id="problema">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          className="text-[#F2F0E9] text-3xl md:text-4xl mb-12 text-center"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Faturamento alto não é<br />sinônimo de lucro.
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map(({ num, question, text }) => (
            <div
              key={num}
              className="bg-[#272A2E] border border-[#2E3237] rounded-xl p-6"
            >
              <span
                className="text-[#C16B45] text-sm font-semibold block mb-4"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {num}
              </span>
              <h3
                className="text-[#F2F0E9] font-semibold text-base mb-3 leading-snug"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {question}
              </h3>
              <p
                className="text-[#F2F0E9]/60 text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Como Funciona ────────────────────────────────────────────────────────────

function ComoFunciona() {
  const passos = [
    { num: "1", title: "Crie sua conta", desc: "14 dias grátis, sem cartão. O guia de início te acompanha etapa por etapa." },
    { num: "2", title: "Cadastre produtos e custos", desc: "Fichas técnicas com insumos reais. O sistema calcula o CMV de cada item." },
    { num: "3", title: "Feche o dia em 3 minutos", desc: "Faturamento, formas de pagamento e pronto. O hábito que alimenta tudo." },
    { num: "4", title: "Receba a análise da Estela", desc: "Insight semanal no e-mail, laudo completo todo mês. Sem precisar ir buscar." },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#272A2E]" id="como-funciona">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          className="text-[#F2F0E9] text-3xl md:text-4xl mb-14 text-center"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Do cadastro ao primeiro CMV real<br />em poucos minutos.
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {passos.map(({ num, title, desc }) => (
            <div key={num} className="flex flex-col items-center text-center">
              <div
                className="w-12 h-12 rounded-full border-2 border-[#C16B45] flex items-center justify-center text-[#C16B45] font-bold text-lg mb-4"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {num}
              </div>
              <h3
                className="text-[#F2F0E9] font-semibold text-base mb-2"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {title}
              </h3>
              <p
                className="text-[#F2F0E9]/60 text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Camadas ──────────────────────────────────────────────────────────────────

function Camadas() {
  const camadas = [
    {
      num: "01",
      label: "CAMADA 01 · FUNDAÇÃO",
      name: "Operacional",
      desc: "A fundação de tudo. Sem conhecer o custo real de cada produto, qualquer análise financeira é imprecisa. Aqui o sistema aprende o que sua cafeteria produz e quanto cada item verdadeiramente custa.",
      quote: '"Sem ficha técnica precisa, qualquer análise financeira é um palpite."',
      tags: ["Fornecedores", "Insumos com histórico de custo", "Fichas técnicas", "Parâmetros de extração", "Produtos do cardápio"],
    },
    {
      num: "02",
      label: "CAMADA 02 · DISCIPLINA",
      name: "Financeiro",
      desc: "A disciplina que sustenta o negócio. Com base operacional sólida, o controle financeiro vira uma rotina de 3 minutos por dia.",
      quote: '"O fechamento de 3 minutos por dia é o hábito que separa quem sobrevive de quem cresce."',
      tags: ["Fechamento diário", "Formas de pagamento", "Despesas por categoria", "DRE gerencial", "Metas mensais"],
    },
    {
      num: "03",
      label: "CAMADA 03 · INTELIGÊNCIA",
      name: "Resultado",
      desc: "A inteligência que transforma dado em decisão. CMV real por produto, alertas automáticos e o laudo da Estela — a IA que lê os números e diz o que fazer.",
      quote: '"O resultado não é só um número. É o diagnóstico que orienta o próximo movimento."',
      tags: ["Dashboard de indicadores", "CMV real", "Alertas automáticos", "Laudo mensal Estela", "Insights semanais por e-mail"],
    },
    {
      num: "04",
      label: "CAMADA 04 · ESTRATÉGIA",
      name: "Crescimento",
      desc: 'A estratégia que só é possível com as três camadas anteriores funcionando. Quando operação, financeiro e resultado estão alinhados, a pergunta muda: não é mais "quanto sobrou?" — é "como crescer com sustentabilidade?"',
      quote: '"Crescer sem base é construir sobre areia. Com as camadas alinhadas, escalar vira estratégia."',
      tags: ["Plano de crescimento personalizado", "Reunião estratégica mensal", "Simulação de cenários", "Consultoria especializada"],
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#272A2E]" id="camadas">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span
            className="text-[#C16B45] text-xs font-semibold uppercase tracking-widest block mb-3"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            O método
          </span>
          <h2
            className="text-[#F2F0E9] text-3xl md:text-4xl mb-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Gestão em Camadas.<br />Uma base para cada decisão.
          </h2>
          <p
            className="text-[#F2F0E9]/60 max-w-2xl mx-auto text-base leading-relaxed"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Não é possível analisar resultado sem controle financeiro. Não é possível controlar finanças sem conhecer a operação. O Método Estrato estrutura essa lógica em quatro camadas interdependentes.
          </p>
        </div>

        <div className="relative pl-10 md:pl-14">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-[#2E3237] overflow-hidden" aria-hidden="true" />

          <div className="flex flex-col gap-12">
            {camadas.map(({ num, label, name, desc, quote, tags }) => (
              <div key={num} className="relative">
                {/* Dot */}
                <div
                  className="absolute -left-10 md:-left-14 top-1 w-6 h-6 rounded-full border-2 border-[#C16B45] bg-[#272A2E] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="w-2 h-2 rounded-full bg-[#C16B45]" />
                </div>

                <div className="bg-[#1F2124] border border-[#2E3237] rounded-xl p-6 md:p-8">
                  <div
                    className="text-[#C16B45] text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {label}
                  </div>
                  <h3
                    className="text-[#F2F0E9] text-2xl mb-3"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {name}
                  </h3>
                  <p
                    className="text-[#F2F0E9]/70 text-sm leading-relaxed mb-4"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {desc}
                  </p>
                  <p
                    className="text-[#F2F0E9]/40 text-sm italic border-l-2 border-[#C16B45]/40 pl-4 mb-5"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {quote}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Manifesto ────────────────────────────────────────────────────────────────

function Manifesto() {
  return (
    <section className="py-20 md:py-28 bg-[#C16B45]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span
          className="text-white/60 text-xs font-semibold uppercase tracking-widest block mb-4"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Nos bastidores, todos os dias
        </span>
        <p
          className="text-white text-2xl md:text-3xl leading-relaxed"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          A gestão acontece depois que as luzes apagam e o caixa fecha.{" "}
          <em>É aí que o Método Estrato trabalha com você.</em>
        </p>
      </div>
    </section>
  );
}

// ─── Estela ───────────────────────────────────────────────────────────────────

function EstelaSection() {
  return (
    <section className="py-20 md:py-28 bg-[#272A2E]" id="estela">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span
                className="bg-[#C16B45] text-white text-xs font-semibold px-2 py-1 rounded"
                style={{ fontFamily: "var(--font-mono)" }}
                aria-hidden="true"
              >
                Estela
              </span>
              <div style={{ fontFamily: "var(--font-sans)" }}>
                <div className="text-[#F2F0E9] font-semibold text-sm">Estela</div>
                <div className="text-[#F2F0E9]/50 text-xs">Assistente de inteligência artificial</div>
              </div>
            </div>

            <h2
              className="text-[#F2F0E9] text-3xl md:text-4xl mb-5"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Análise que entende<br />de cafeteria.
            </h2>
            <p
              className="text-[#F2F0E9]/70 text-base leading-relaxed mb-4"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              A Estela não é um chatbot genérico. Ela lê os dados reais do seu estabelecimento, cruzando as quatro camadas — operacional, financeiro, resultado e crescimento — para gerar insights que fazem sentido no contexto do seu negócio.
            </p>
            <p
              className="text-[#F2F0E9]/70 text-base leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Toda semana, um insight direto no seu e-mail. Todo mês, um laudo completo com diagnóstico e recomendações. Sem precisar ir buscar — o dado vem até você.
            </p>
          </div>

          {/* Right — Email preview (proporção 4:5) */}
          <div>
            <div
              className="bg-[#1F2124] border border-[#2E3237] rounded-xl overflow-hidden shadow-xl"
              style={{ aspectRatio: "4/5" }}
              role="img"
              aria-label="Exemplo de e-mail semanal enviado pela Estela com resumo de faturamento e um alerta de CMV"
            >
              {/* Email Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#2E3237]">
                <div className="flex items-center gap-3">
                  <span
                    className="bg-[#C16B45] text-white text-[10px] font-bold px-2 py-1 rounded flex-shrink-0"
                    style={{ fontFamily: "var(--font-mono)" }}
                    aria-hidden="true"
                  >
                    Estela
                  </span>
                  <div style={{ fontFamily: "var(--font-sans)" }}>
                    <div className="text-[#F2F0E9] text-xs font-semibold">Estela · Método Estrato</div>
                    <div className="text-[#F2F0E9]/40 text-[10px]">naoresponda@metodoestrato.com</div>
                  </div>
                </div>
                <span
                  className="text-[#F2F0E9]/40 text-[10px]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  seg, 08:08
                </span>
              </div>

              {/* Subject */}
              <div
                className="px-5 py-3 border-b border-[#2E3237] text-[#F2F0E9] text-sm font-semibold"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Seu insight da semana — Café Aurora
              </div>

              {/* Body */}
              <div className="px-5 py-5 flex flex-col gap-4">
                <p
                  className="text-[#F2F0E9]/70 text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Boa semana, Pedro. Você faturou R$ 8.420 — 12% acima da semana anterior. Sexta foi seu melhor dia (R$ 1.680). O PIX representou 58% das vendas.
                </p>
                <div className="bg-[#272A2E] border border-[#C16B45]/30 rounded-lg p-4">
                  <p
                    className="text-[#F2F0E9]/80 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    ⚠ Atenção: sua ficha técnica do cappuccino 200ml está há 22 dias sem revisão. CMV teórico em 33,8%, acima da meta de 31%. A diferença equivale a R$ 142 de margem por semana.
                  </p>
                </div>
                <a
                  href="https://metodoestrato.com/criar-conta"
                  className="inline-block bg-[#C16B45] hover:bg-[#A85A38] text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors no-underline text-center"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Ver no painel →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Comparativo ──────────────────────────────────────────────────────────────

function Comparativo() {
  const semEstrato = [
    "Planilha desatualizada — ou nenhum controle",
    "CMV estimado \"no olho\"",
    "Resultado só no fechamento do mês",
    "Preço definido no feeling",
    "Reajuste de insumo descoberto tarde",
    "Crescimento na tentativa, sem plano",
  ];
  const comEstrato = [
    "Fechamento diário em 3 minutos",
    "CMV real, por produto, sempre atualizado",
    "Dashboard com resultado em tempo real",
    "Precificação com margem calculada",
    "Alerta automático de variação de custo",
    "Plano de crescimento com a Estela",
  ];

  return (
    <section className="py-20 md:py-28" id="comparativo">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          className="text-[#F2F0E9] text-3xl md:text-4xl text-center mb-3"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          O que muda com o Método Estrato.
        </h2>
        <p
          className="text-[#F2F0E9]/60 text-center mb-12 text-base"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          A diferença entre decidir com dado e decidir no escuro.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Sem Estrato */}
          <div className="bg-[#272A2E] border border-[#2E3237] rounded-xl p-6">
            <div
              className="flex items-center gap-2 text-[#F2F0E9]/50 font-semibold text-sm mb-5"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
              Sem Método Estrato
            </div>
            <ul className="flex flex-col gap-3">
              {semEstrato.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[#F2F0E9]/50 text-sm"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <XIcon className="text-[#F2F0E9]/30 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Com Estrato */}
          <div className="bg-[#272A2E] border border-[#C16B45]/30 rounded-xl p-6">
            <div
              className="flex items-center gap-2 text-[#C16B45] font-semibold text-sm mb-5"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12l5 5L20 7" />
              </svg>
              Com Método Estrato
            </div>
            <ul className="flex flex-col gap-3">
              {comEstrato.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[#F2F0E9] text-sm"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <CheckIcon className="text-[#C16B45] mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Segmentos ────────────────────────────────────────────────────────────────

function Segmentos() {
  const segmentos = [
    {
      name: "Cafeterias",
      desc: "Do espresso ao método, cada extração com custo conhecido e margem calculada.",
      tag: "Onde tudo começou",
      destaque: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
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
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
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
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M12 3c1.5 0 2 1.2 2 2s-.7 1.6-.7 2.4c0 .6.4 1 1 1 .8 0 1.5-.6 2.2-.6 1 0 1.5.8 1.5 1.7 0 1-.7 1.5-1 2.5H7c-.3-1-1-1.5-1-2.5 0-.9.5-1.7 1.5-1.7.7 0 1.4.6 2.2.6.6 0 1-.4 1-1C10.7 8.6 10 8.2 10 7.2c0-.9.5-1.9 2-1.9Z" />
          <path d="M5 12h14l-1 7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2l-1-7Z" />
        </svg>
      ),
    },
    {
      name: "Bistrôs & brunch",
      desc: "Cardápio enxuto e experiência premium exigem saber exatamente o que dá lucro.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M7 3v7a2 2 0 0 0 2 2v9M7 3v9M9 3v9M17 3c-1.7 0-3 1.8-3 4s1 4 1 4v11" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 md:py-28" id="segmentos">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          className="text-[#F2F0E9] text-3xl md:text-4xl text-center mb-4"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Nascido no café.<br />Feito para o balcão.
        </h2>
        <p
          className="text-[#F2F0E9]/60 text-center mb-12 max-w-2xl mx-auto text-base leading-relaxed"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          O Método Estrato foi construído dentro da realidade das cafeterias — mas a lógica das camadas funciona para qualquer negócio de alimentação artesanal onde ficha técnica, CMV e margem decidem o jogo.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {segmentos.map(({ name, desc, tag, destaque, icon }) => (
            <div
              key={name}
              className={`rounded-xl p-6 border ${
                destaque
                  ? "border-[#C16B45]/40 bg-[#C16B45]/10"
                  : "border-[#2E3237] bg-[#272A2E]"
              }`}
            >
              <div className={`mb-4 ${destaque ? "text-[#C16B45]" : "text-[#F2F0E9]/50"}`} aria-hidden="true">
                {icon}
              </div>
              <h3
                className="text-[#F2F0E9] font-semibold text-base mb-2"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {name}
              </h3>
              <p
                className="text-[#F2F0E9]/60 text-sm leading-relaxed mb-3"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {desc}
              </p>
              {tag && (
                <span
                  className="text-[10px] text-[#C16B45] font-semibold uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {tag}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Planos ───────────────────────────────────────────────────────────────────

function Planos() {
  const planos = [
    {
      name: "Plus",
      price: "197",
      desc: "O controle que você precisa, sem o feeling.",
      features: ["Dashboard financeiro", "CMV por produto", "Despesas e DRE", "Calculadora de precificação", "Produtos ilimitados", "1 usuário"],
    },
    {
      name: "Premium",
      price: "447",
      desc: "Tudo do Plus com a Estela em campo.",
      badge: "MAIS ESCOLHIDO",
      destaque: true,
      features: ["Tudo do Plus", "Laudo mensal da Estela (IA)", "Insights semanais por e-mail", "Alertas automáticos", "Metas e acompanhamento", "Até 3 usuários"],
    },
    {
      name: "Pro",
      price: "797",
      desc: "Para quem quer escalar com acompanhamento.",
      features: ["Tudo do Premium", "Onboarding individual com consultor", "Revisão trimestral", "Até 5 usuários"],
    },
    {
      name: "Black",
      price: "1.497",
      desc: "Co-gestão estratégica contínua.",
      features: ["Tudo do Pro", "Reunião estratégica mensal", "Plano de crescimento personalizado", "Análises de cenário sob demanda"],
    },
  ];

  return (
    <section className="py-20 md:py-28" id="planos">
      <div className="max-w-6xl mx-auto px-6">
        {/* Garantia */}
        <Card className="mb-16 max-w-2xl mx-auto text-center">
          <CardHeader className="items-center pb-2">
            <div
              className="w-12 h-12 rounded-full border-2 border-[#C16B45] flex items-center justify-center mb-2 text-[#C16B45]"
              aria-hidden="true"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2l8 3v6c0 5-3.4 8.4-8 11-4.6-2.6-8-6-8-11V5l8-3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <CardTitle
              className="text-2xl"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Comece sem risco.
            </CardTitle>
            <CardDescription
              className="text-sm leading-relaxed max-w-sm"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Você só assina se enxergar valor real na operação do seu negócio. Sem burocracia para sair, sem multa, sem letra miúda.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap justify-center gap-4 pt-2">
            {["14 dias grátis", "Sem cartão de crédito", "Cancele quando quiser", "Pagamento seguro via Asaas"].map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 text-[#F2F0E9]/70 text-sm"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <CheckIcon className="text-[#C16B45]" />
                {item}
              </span>
            ))}
          </CardContent>
        </Card>

        <h2
          className="text-[#F2F0E9] text-3xl md:text-4xl text-center mb-3"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Escolha sua camada de entrada.
        </h2>
        <p
          className="text-[#F2F0E9]/60 text-center mb-12 text-base"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Cada plano inclui tudo do anterior. Comece pela base — ou vá direto para onde a Estela entra em campo no primeiro mês.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {planos.map(({ name, price, desc, features, badge, destaque }) => (
            <Card
              key={name}
              className={`flex flex-col relative ${
                destaque ? "border-[#C16B45]" : ""
              }`}
            >
              {badge && (
                <span
                  className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C16B45] text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider whitespace-nowrap"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {badge}
                </span>
              )}
              <CardHeader className="pb-3">
                <CardTitle
                  className="text-lg"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {name}
                </CardTitle>
                <div
                  className="text-[#F2F0E9] text-2xl font-bold tabular-nums"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  R$ <span className="text-3xl">{price}</span>/mês
                </div>
                <CardDescription style={{ fontFamily: "var(--font-sans)" }}>
                  {desc}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="flex flex-col gap-2.5">
                  {features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-[#F2F0E9]/70 text-sm"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      <CheckIcon className="text-[#C16B45] mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  variant={destaque ? "default" : "outline"}
                  className="w-full"
                  asChild
                >
                  <a
                    href="https://metodoestrato.com/criar-conta"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Começar grátis →
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <p
          className="text-center text-[#F2F0E9]/40 text-xs mt-8"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          14 dias de avaliação gratuita · Sem cartão de crédito · Cancele quando quiser
        </p>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

function Faq() {
  return (
    <section className="py-20 md:py-28 bg-[#272A2E]" id="faq">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          className="text-[#F2F0E9] text-3xl md:text-4xl text-center mb-3"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Dúvidas comuns.
        </h2>
        <p
          className="text-[#F2F0E9]/60 text-center mb-12 text-base"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Se a sua não estiver aqui, escreva para{" "}
          <a
            href="mailto:contato@metodoestrato.com"
            className="text-[#C16B45] no-underline hover:underline"
          >
            contato@metodoestrato.com
          </a>
          .
        </p>
        <FaqAccordion />
      </div>
    </section>
  );
}

// ─── CTA Final ────────────────────────────────────────────────────────────────

function CtaFinal() {
  return (
    <section className="py-24 md:py-32 bg-[#1F2124]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2
          className="text-[#F2F0E9] text-3xl md:text-5xl mb-5 leading-tight"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Construa a base.<br />Controle o resultado.<br />Cresça com estratégia.
        </h2>
        <p
          className="text-[#F2F0E9]/60 text-base mb-8"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          14 dias grátis. Sem cartão. Sem planilha. Sem fim de mês surpresa.
        </p>
        <a
          href="https://metodoestrato.com/criar-conta"
          className="inline-block bg-[#C16B45] hover:bg-[#A85A38] text-white font-semibold px-10 py-4 rounded text-lg transition-colors no-underline"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Começar agora →
        </a>
      </div>
    </section>
  );
}

// ─── WhatsApp Float ───────────────────────────────────────────────────────────

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/5521920235398?text=Ol%C3%A1%21%20Tenho%20interesse%20no%20M%C3%A9todo%20Estrato."
      className="fixed bottom-20 md:bottom-6 right-5 z-[70] flex items-center gap-2 bg-[#25D366] hover:bg-[#1DA850] text-white text-sm font-semibold px-4 py-3 rounded-full shadow-lg transition-colors no-underline"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a equipe pelo WhatsApp"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      <span className="hidden sm:inline">Falar com a equipe</span>
    </a>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <StatsCounter />
        <Problema />
        <ComoFunciona />
        <Camadas />
        <Manifesto />
        <EstelaSection />
        <Comparativo />
        <Segmentos />
        <Planos />
        <Faq />
        <CtaFinal />
      </main>
      <FooterWithModals />
      <WhatsAppFloat />
      <StickyCtaMobile />
    </>
  );
}
