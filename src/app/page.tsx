import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Navbar from "./components/Navbar";
import FaqAccordion from "./components/FaqAccordion";
import StickyCtaMobile from "./components/StickyCtaMobile";
import FooterWithModals from "./components/FooterWithModals";
import HeroSection from "./components/HeroSection";
import CamadasSection from "./components/CamadasSection";
import PlanosSection from "./components/PlanosSection";
import Reveal from "./components/RevealWrapper";
import FloatingImage from "./components/FloatingImage";
import DepthGauge from "./components/DepthGauge";
import { WHATSAPP_DIAGNOSTICO_URL, APP_ENTRAR_URL } from "./components/contato";

/**
 * As 6 imagens flutuantes (ver prompts de geração fornecidos ao cliente)
 * ainda não existem no repo. Em vez de referenciar caminhos quebrados, cada
 * seção checa em build/render time se o arquivo já foi colocado em public/ —
 * assim que os PNGs chegarem, a troca do placeholder pela imagem real é
 * automática, sem precisar editar código de novo.
 */
function publicImageExists(relPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", relPath));
  } catch {
    return false;
  }
}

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
    <section className="layer" style={{ "--z": 2, background: "var(--rock)" } as React.CSSProperties} id="problema">
      <Reveal className="max-w-6xl mx-auto px-6 py-8 md:py-0" as="div">
        <h2
          className="text-[#F2F0E9] text-2xl md:text-4xl mb-5 md:mb-12 text-center leading-snug md:leading-tight"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Faturamento alto não é<br />sinônimo de lucro.
        </h2>
        <div className="flex flex-col md:grid md:grid-cols-3 gap-3 md:gap-6">
          {cards.map(({ num, question, text }) => (
            <div
              key={num}
              className="bg-[#15171A] border border-[#262B2E] rounded-xl p-3.5 md:p-6 flex md:block items-start gap-3"
            >
              <span
                className="text-[#C16B45] text-xs md:text-sm font-semibold shrink-0 md:block md:mb-4"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {num}
              </span>
              <div className="min-w-0">
                <h3
                  className="text-[#F2F0E9] font-semibold text-sm md:text-base mb-0.5 md:mb-3 leading-snug"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {question}
                </h3>
                <p
                  className="text-[#F2F0E9]/60 text-xs md:text-sm leading-snug md:leading-relaxed line-clamp-2 md:line-clamp-none"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// ─── Como Funciona ────────────────────────────────────────────────────────────

function ComoFunciona() {
  const passos = [
    { num: "1", title: "Diagnóstico", desc: "Uma conversa pelo WhatsApp para entender a sua operação. A proposta vem depois." },
    { num: "2", title: "A equipe monta as fichas", desc: "Fichas técnicas dos produtos mais vendidos, com insumos reais. O CMV de cada item é calculado por nós." },
    { num: "3", title: "Você fecha o dia em 3 minutos", desc: "Faturamento e formas de pagamento. É a única tarefa que fica com você." },
    { num: "4", title: "Laudo mensal de margem", desc: "Todo mês a equipe entrega o laudo: onde a margem vazou e o que ajustar. No meio do caminho, a Estela manda alertas no seu e-mail." },
  ];

  return (
    <section className="layer" style={{ "--z": 3, background: "var(--sediment)" } as React.CSSProperties} id="como-funciona">
      <Reveal className="max-w-6xl mx-auto px-6 py-8 md:py-0" as="div">
        <h2
          className="text-[#F2F0E9] text-2xl md:text-4xl mb-5 md:mb-14 text-center leading-snug md:leading-tight"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Do diagnóstico ao primeiro<br />laudo de margem.
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {passos.map(({ num, title, desc }) => (
            <div key={num} className="flex flex-col text-center">
              <div
                className="w-9 h-9 md:w-12 md:h-12 rounded-full border-2 border-[#C16B45] flex items-center justify-center text-[#C16B45] font-bold text-sm md:text-lg mb-2 md:mb-4 mx-auto"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {num}
              </div>
              <h3
                className="text-[#F2F0E9] font-semibold text-xs md:text-base mb-1 md:mb-2 leading-snug line-clamp-2"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {title}
              </h3>
              <p
                className="text-[#F2F0E9]/60 text-[11px] md:text-sm leading-snug md:leading-relaxed line-clamp-3 md:line-clamp-none"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// ─── Estrato Nome ─────────────────────────────────────────────────────────────

function EstratoNome() {
  const bgImage = "/images/estrato-fundo.jpg";
  return (
    <section className="relative py-14 md:py-24 bg-[#0B0C0D] overflow-hidden">
      {publicImageExists(bgImage) && (
        <>
          <Image
            src={bgImage}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover opacity-80"
            style={{ filter: "brightness(0.75) saturate(1)" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 75% at 50% 50%, rgba(11,12,13,.75) 0%, rgba(11,12,13,.4) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      )}
      <Reveal className="relative max-w-3xl mx-auto px-6 text-center" as="div">
        <h2
          className="text-[#F2F0E9] text-3xl md:text-4xl mb-6"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Por que Estrato?
        </h2>
        <p
          className="text-[#F2F0E9]/70 text-base md:text-lg leading-relaxed"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Estrato vem do solo: formado por sedimentos que se acumulam ao longo do tempo, cada um sustentando o próximo. Um negócio sólido nasce do mesmo jeito — do chão de fábrica ao crescimento planejado. O Método Estrato organiza essa construção para você.
        </p>
      </Reveal>
    </section>
  );
}

// ─── Manifesto ────────────────────────────────────────────────────────────────

function Manifesto() {
  const bgImage = "/images/manifesto-fundo.jpg";
  return (
    <section className="relative py-14 md:py-24 bg-[#C16B45] overflow-hidden">
      {publicImageExists(bgImage) && (
        <>
          <Image
            src={bgImage}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover opacity-80"
            style={{ filter: "brightness(0.95) saturate(1.05)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "rgba(193,107,69,.32)" }}
            aria-hidden="true"
          />
        </>
      )}
      <Reveal className="relative max-w-3xl mx-auto px-6 text-center" as="div">
        <p
          className="text-white text-2xl md:text-3xl leading-relaxed"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Todo conteúdo de gestão que existe em teoria — aqui vira trabalho feito por quem entende. Para o dono que domina o balcão mas não tem tempo para ser gestor. Para quem tem os números na mão mas não sabe o que eles estão dizendo. O Método Estrato não substitui o seu feeling. <em>Ele te dá o que o feeling não consegue: certeza.</em>
        </p>
      </Reveal>
    </section>
  );
}

// ─── Estela ───────────────────────────────────────────────────────────────────

function EstelaSection() {
  const markImage = "/images/estela-mark.png";
  return (
    <section className="py-14 md:py-24 bg-[#15171A]" id="estela">
      <Reveal className="max-w-6xl mx-auto px-6" as="div">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              {publicImageExists(markImage) ? (
                <div className="w-10 h-10 flex-shrink-0">
                  <FloatingImage src={markImage} alt="" size={40} />
                </div>
              ) : (
                <span
                  className="w-10 h-10 min-w-[40px] rounded-full bg-[#C16B45] flex items-center justify-center text-[#F2F0E9] text-lg flex-shrink-0"
                  style={{ fontFamily: "'DM Serif Display', serif" }}
                  aria-hidden="true"
                >
                  E
                </span>
              )}
              <div style={{ fontFamily: "var(--font-sans)" }}>
                <div className="text-[#F2F0E9] font-semibold text-sm">Estela</div>
                <div className="text-[#F2F0E9]/50 text-xs">CFO de bolso do seu negócio</div>
              </div>
            </div>

            <h2
              className="text-[#F2F0E9] text-3xl md:text-4xl mb-5"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              A CFO de bolso que<br />protege o seu caixa.
            </h2>
            <p
              className="text-[#F2F0E9]/70 text-base leading-relaxed mb-4"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              A Estela não é um chatbot genérico. Ela cruza as quatro camadas do seu negócio — operacional, financeiro, resultado e crescimento — para decidir com você: quando reajustar um preço, onde a quebra de insumo está corroendo a margem e para onde o caixa está caminhando.
            </p>
            <p
              className="text-[#F2F0E9]/70 text-base leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Toda semana, um alerta direto no seu e-mail — antes que o problema vire prejuízo. Todo mês, uma projeção completa de caixa e margem, gerada a partir dos seus fechamentos reais e disponível a partir de 7 dias de dados. Sem precisar ir buscar — a decisão vem até você.
            </p>
          </div>

          {/* Right — Email preview (proporção 4:5) */}
          <div>
            <div
              className="bg-[#0B0C0D] border border-[#262B2E] rounded-xl overflow-hidden shadow-xl"
              style={{ aspectRatio: "4/5" }}
              role="img"
              aria-label="Exemplo de e-mail semanal enviado pela Estela com resumo de faturamento e uma decisão recomendada de precificação"
            >
              {/* Email Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#262B2E]">
                <div className="flex items-center gap-3">
                  {publicImageExists(markImage) ? (
                    <div className="w-[26px] h-[26px] min-w-[26px] rounded-full overflow-hidden relative flex-shrink-0" aria-hidden="true">
                      <Image src={markImage} alt="" fill sizes="26px" className="object-cover" />
                    </div>
                  ) : (
                    <span
                      className="w-[26px] h-[26px] min-w-[26px] rounded-full bg-[#C16B45] flex items-center justify-center text-[#F2F0E9] text-xs flex-shrink-0"
                      style={{ fontFamily: "'DM Serif Display', serif" }}
                      aria-hidden="true"
                    >
                      E
                    </span>
                  )}
                  <div style={{ fontFamily: "var(--font-sans)" }}>
                    <div className="text-[#F2F0E9] text-xs font-semibold">Estela · Método Estrato</div>
                    <div className="text-[#F2F0E9]/60 text-[10px]">naoresponda@metodoestrato.com</div>
                  </div>
                </div>
                <span
                  className="text-[#F2F0E9]/60 text-[10px]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  seg, 08:08
                </span>
              </div>

              {/* Subject */}
              <div
                className="px-5 py-3 border-b border-[#262B2E] text-[#F2F0E9] text-sm font-semibold"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Decisão da semana — Café Aurora
              </div>

              {/* Body */}
              <div className="px-5 py-5 flex flex-col gap-4">
                <p
                  className="text-[#F2F0E9]/70 text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Boa semana, Pedro. Você faturou R$ 8.420 — 12% acima da semana anterior. Sexta foi seu melhor dia (R$ 1.680). O PIX representou 58% das vendas.
                </p>
                <div className="bg-[#15171A] border border-[#C16B45]/30 rounded-lg p-4">
                  <p
                    className="text-[#F2F0E9]/80 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    ⚠ Decisão recomendada: sua ficha técnica do cappuccino 200ml está há 22 dias sem revisão. CMV teórico em 33,8%, 2,8 pontos acima da meta. Ajuste o preço em R$ 0,40 ou você perde R$ 142 de margem essa semana.
                  </p>
                </div>
                <a
                  href={APP_ENTRAR_URL}
                  className="inline-block bg-[#C16B45] hover:bg-[#A85A38] text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors no-underline text-center"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Ver no painel →
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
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
    "Fichas técnicas montadas pela equipe",
    "CMV real por produto, acompanhado todo mês",
    "Laudo mensal dizendo o que ajustar",
    "Precificação com margem calculada",
    "Alerta automático de variação de custo",
    "Sua parte: fechamento diário em 3 minutos",
  ];

  return (
    <section className="py-14 md:py-24" id="comparativo">
      <Reveal className="max-w-6xl mx-auto px-6" as="div">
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
          A diferença entre ter alguém cuidando da sua margem e descobrir o prejuízo no fim do mês.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Sem Estrato */}
          <div className="bg-[#15171A] border border-[#262B2E] rounded-xl p-6">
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
                  <XIcon className="text-[#F2F0E9]/55 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Com Estrato */}
          <div className="bg-[#15171A] border border-[#C16B45]/30 rounded-xl p-6">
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
      </Reveal>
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
      image: "/images/segmentos/cafeterias.jpg",
      checklist: [
        "Dose, rendimento e perda por extração",
        "Custo do grão por safra e fornecedor",
        "Margem real de cada bebida do cardápio",
      ],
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
      image: "/images/segmentos/padarias.jpg",
      checklist: [
        "Perda de fermentação e quebra de forno",
        "Custo por hora de mão de obra na massa",
        "Reajuste de farinha refletido no preço",
      ],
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
      image: "/images/segmentos/docerias.jpg",
      checklist: [
        "Sub-receitas encadeadas com custo próprio",
        "Sazonalidade de fruta e chocolate",
        "Rendimento real por fornada",
      ],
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
      image: "/images/segmentos/bistros.jpg",
      checklist: [
        "Custo por prato montado, não por insumo",
        "Ticket médio por turno e por mesa",
        "Engenharia de cardápio por margem",
      ],
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M7 3v7a2 2 0 0 0 2 2v9M7 3v9M9 3v9M17 3c-1.7 0-3 1.8-3 4s1 4 1 4v11" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-14 md:py-24" id="segmentos">
      <Reveal className="max-w-6xl mx-auto px-6" as="div">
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
          {segmentos.map(({ name, desc, tag, destaque, icon, image, checklist }) => (
            <div
              key={name}
              tabIndex={0}
              className={`seg rounded-xl min-h-[300px] flex flex-col border outline-none focus-visible:ring-2 focus-visible:ring-[#C16B45] ${
                destaque
                  ? "border-[#C16B45]/40 bg-[#C16B45]/10"
                  : "border-[#262B2E] bg-[#15171A]"
              }`}
            >
              {publicImageExists(image) ? (
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#15171A] via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
              ) : (
                <div className={`p-6 pb-0 ${destaque ? "text-[#C16B45]" : "text-[#F2F0E9]/50"}`} aria-hidden="true">
                  {icon}
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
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

              {/* Painel que sobe no hover/focus — o que entra na ficha técnica */}
              <div className="seg-panel rounded-b-xl">
                <span
                  className="text-[#C16B45] text-[10px] font-semibold uppercase tracking-widest block mb-3"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  O que entra na ficha
                </span>
                <ul className="flex flex-col gap-2">
                  {checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[#F2F0E9]/80 text-xs leading-snug"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      <CheckIcon className="text-[#C16B45] mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// ─── Planos — ver src/app/components/PlanosSection.tsx ───────────────────────

// ─── FAQ ──────────────────────────────────────────────────────────────────────

function Faq() {
  return (
    <section className="py-14 md:py-24 bg-[#15171A]" id="faq">
      <Reveal className="max-w-6xl mx-auto px-6" as="div">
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
      </Reveal>
    </section>
  );
}

// ─── CTA Final ────────────────────────────────────────────────────────────────

function CtaFinal() {
  const bgImage = "/images/cta-fundo.jpg";
  return (
    <section className="relative py-20 md:py-28 bg-[#0B0C0D] overflow-hidden">
      {publicImageExists(bgImage) && (
        <>
          <Image
            src={bgImage}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover opacity-75"
            style={{ filter: "brightness(0.7) saturate(1)" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(11,12,13,.72) 0%, rgba(11,12,13,.45) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      )}
      <Reveal className="relative max-w-3xl mx-auto px-6 text-center" as="div">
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
          Você cuida do balcão. A equipe Método Estrato cuida da margem. Sem planilha, sem fim de mês surpresa.
        </p>
        <a
          href={WHATSAPP_DIAGNOSTICO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#C16B45] hover:bg-[#A85A38] text-white font-semibold px-10 py-4 rounded text-lg transition-colors no-underline"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Quero um diagnóstico →
        </a>
      </Reveal>
    </section>
  );
}

// ─── WhatsApp Float ───────────────────────────────────────────────────────────

function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_DIAGNOSTICO_URL}
      className="fixed bottom-20 md:bottom-6 right-5 z-[70] flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA850] text-white text-sm font-semibold w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full shadow-lg transition-colors no-underline"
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
      <DepthGauge />
      <main id="conteudo" className="shell">
        {/* Tudo daqui até a camada 04 empilha — sobreposição de seções ao
            rolar, como floema.com. O container `.stack` delimita o sticky:
            quando ele acaba (fim da CamadasSection), o efeito acaba junto
            e o scroll volta ao normal pro resto da página. */}
        <div className="stack">
          <HeroSection />
          <Problema />
          <ComoFunciona />
          <CamadasSection />
        </div>
        <EstratoNome />
        <Manifesto />
        <EstelaSection />
        <Comparativo />
        <Segmentos />
        <PlanosSection />
        <Faq />
        <CtaFinal />
      </main>
      <FooterWithModals />
      <WhatsAppFloat />
      <StickyCtaMobile />
    </>
  );
}
