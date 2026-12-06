import Reveal from "./RevealWrapper";
import Cta from "./Cta";
import { APP_CRIAR_CONTA_URL } from "./contato";

const PASSOS = [
  { num: "01", title: "Diagnóstico no WhatsApp", desc: "Entendemos o tamanho da sua operação, seu cardápio e onde sua margem pode estar vazando." },
  { num: "02", title: "Proposta sob medida", desc: "Você recebe o escopo exato e as condições em contrato, sem letras miúdas nem planos genéricos." },
  { num: "03", title: "Virada de chave", desc: "Nossa equipe estrutura sua Curva A e assume o acompanhamento contínuo; você só lança o fechamento diário." },
];

const ENTREGAS = [
  "Fichas técnicas da Curva A montadas pela equipe",
  "Acompanhamento vivo de CMV e alertas de custo",
  "Laudo mensal de margem com a Estela",
  "Sua rotina reduzida a 3 minutos no fechamento do dia",
];

export default function OfertaSection() {
  return (
    <section id="contratacao" data-layer="CONTRATAÇÃO" aria-labelledby="oferta-titulo" className="bg-surface">
      <Reveal className="max-w-6xl mx-auto px-5 md:px-8 py-[88px] md:py-[136px]">
        <p className="eyebrow text-ink-muted mb-5">Como funciona a contratação</p>
        <h2 id="oferta-titulo" className="h2-lg text-ink mb-14 md:mb-20 max-w-3xl">
          Primeiro o diagnóstico. <em>Depois a arquitetura</em> do seu lucro.
        </h2>

        <ol className="list-none p-0 m-0 vline md:border-l-0 md:pl-0 mb-16 md:mb-24 md:grid md:grid-cols-3 md:border-y md:border-hairline">
          {PASSOS.map(({ num, title, desc }, i) => (
            <li
              key={num}
              className={`py-8 md:py-10 ${i > 0 ? "border-t border-hairline md:border-t-0 md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
            >
              <span className="font-serif italic text-[2rem] leading-none text-accent block mb-4" aria-hidden="true">
                {num}
              </span>
              <h3 className="font-serif text-2xl leading-snug text-ink mb-2">
                <span className="sr-only">Passo {num}: </span>
                {title}
              </h3>
              <p className="m-0 text-ink-muted text-base">{desc}</p>
            </li>
          ))}
        </ol>

        {/* Destaque aberto, separado só por hairline */}
        <div className="hairline-top pt-10 grid md:grid-cols-2 gap-12 md:gap-20">
          <div>
            <p className="eyebrow text-accent mb-6">Arquitetura de Lucro · Proposta após diagnóstico</p>
            <Cta />
            <p className="mt-4 text-xs text-ink-muted">Conversa direta no WhatsApp · Dados protegidos — LGPD</p>
          </div>
          <ul className="list-none p-0 m-0">
            {ENTREGAS.map((e, i) => (
              <li key={e} className="hairline-top last:border-b last:border-hairline py-4 flex gap-5 text-ink">
                <span className="font-mono text-[11px] tracking-[0.1em] text-accent pt-1.5">0{i + 1}</span>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Opção secundária: só uma linha de 1px */}
        <div className="hairline-top mt-20 pt-6">
          <p className="m-0 text-sm text-ink-muted">
            Prefere operar a plataforma por conta própria?{" "}
            <a href={APP_CRIAR_CONTA_URL} className="link-quiet underline inline-flex items-center min-h-12 text-ink">
              Conhecer o acesso self-service →
            </a>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
