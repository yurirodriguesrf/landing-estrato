import Reveal from "./RevealWrapper";
import Cta from "./Cta";
import { APP_CRIAR_CONTA_URL } from "./contato";

const PASSOS = [
  {
    num: "01",
    tempo: "ETAPA INICIAL",
    title: "Diagnóstico no WhatsApp",
    desc: "Conversamos diretamente sobre o porte da sua casa, a complexidade do cardápio e onde sua margem pode estar escapando hoje.",
  },
  {
    num: "02",
    tempo: "ESCOPO CLARO",
    title: "Proposta sob medida",
    desc: "Você recebe o escopo detalhado e o contrato de prestação de serviço, com mensalidade recorrente via Asaas (PIX ou cartão), sem letras miúdas.",
  },
  {
    num: "03",
    tempo: "OPERAÇÃO VIVA",
    title: "Virada de chave na Curva A",
    desc: "Nossa equipe levanta suas fichas técnicas prioritárias e assume a vigilância de CMV. Sua única rotina passa a ser os 3 minutos do fechamento diário.",
  },
];

const ENTREGAS = [
  "Estruturação completa das fichas técnicas da Curva A pela nossa equipe",
  "Conciliação do fechamento diário, despesas categorizadas e DRE gerencial",
  "Monitoramento vivo de CMV com alertas semanais de desvio de insumo",
  "Laudo executivo mensal com a Estela e plano prático de decisões",
];

export default function OfertaSection() {
  return (
    <section
      id="contratacao"
      data-layer="PROPOSTA"
      aria-labelledby="oferta-titulo"
      className="bg-surface hairline-top"
    >
      <div className="arch-shell py-24 md:py-[140px]">
        <Reveal className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent mb-4">07 · Como funciona a contratação</p>
            <h2 id="oferta-titulo" className="h2-lg text-ink m-0">
              Primeiro o diagnóstico. <em>Depois a arquitetura</em> do seu lucro.
            </h2>
          </div>
          <p className="lg:col-span-5 text-ink-muted m-0">
            Não vendemos pacotes genéricos de prateleira. Dimensionamos o acompanhamento conforme o volume da operação e a quantidade de receitas produzidas na casa.
          </p>
        </Reveal>

        <ol className="list-none p-0 m-0 vline md:border-l-0 md:pl-0 mb-16 md:mb-24 md:grid md:grid-cols-3 md:border-y md:border-hairline">
          {PASSOS.map(({ num, tempo, title, desc }, i) => (
            <Reveal
              as="li"
              key={num}
              delayMs={i * 90}
              className={`py-8 md:py-11 flex flex-col justify-between gap-6 ${
                i > 0
                  ? "border-t border-hairline md:border-t-0 md:border-l md:pl-9"
                  : ""
              } ${i < 2 ? "md:pr-9" : ""}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="font-serif italic text-3xl leading-none text-accent"
                  aria-hidden="true"
                >
                  {num}
                </span>
                <span className="font-mono text-[10px] tracking-[0.11em] uppercase text-ink-subtle">
                  {tempo}
                </span>
              </div>
              <div>
                <h3 className="font-serif text-2xl leading-snug text-ink mb-2.5">
                  <span className="sr-only">Passo {num}: </span>
                  {title}
                </h3>
                <p className="m-0 text-ink-muted text-[0.95rem] leading-relaxed">
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        {/* Bloco arquitetônico de proposta e entregáveis */}
        <Reveal className="border border-hairline rounded-[2px] bg-paper p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent mb-3">
              Escopo acompanhado · Contrato sob medida
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-ink leading-tight mb-4">
              Pronto para enxergar a margem real da sua casa?
            </h3>
            <p className="text-sm text-ink-muted mb-7 leading-relaxed">
              Agende o diagnóstico inicial pelo WhatsApp. Após alinharmos o escopo, a formalização é feita em contrato com gestão recorrente via Asaas (PIX ou cartão).
            </p>
            <Cta accent origem="contratacao">
              Iniciar diagnóstico no WhatsApp
            </Cta>
            <p className="mt-3.5 text-xs text-ink-subtle">
              Sigilo comercial das suas receitas · Conformidade LGPD
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.11em] text-ink-subtle mb-3">
              O QUE FICA SOB OPERAÇÃO DA NOSSA EQUIPE
            </p>
            <ul className="list-none p-0 m-0 border-b border-hairline">
              {ENTREGAS.map((e, i) => (
                <li
                  key={e}
                  className="border-t border-hairline py-4 flex items-baseline gap-5 text-ink text-[0.95rem]"
                >
                  <span className="font-mono text-[11px] tracking-[0.1em] text-accent tnum">
                    0{i + 1}
                  </span>
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Opção secundária discreta para operação autônoma */}
        <div className="mt-12 pt-6 hairline-top flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="m-0 text-sm text-ink-muted">
            Prefere cadastrar tudo e operar a plataforma por conta própria, sem acompanhamento da equipe?
          </p>
          <a
            href={APP_CRIAR_CONTA_URL}
            className="link-quiet underline inline-flex items-center min-h-11 text-sm font-medium text-ink shrink-0"
          >
            Conhecer o acesso self-service →
          </a>
        </div>
      </div>
    </section>
  );
}
