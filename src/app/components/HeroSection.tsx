import Image from "next/image";
import Cta from "./Cta";

const METRICAS_CAPA = [
  { valor: "3 min", rotulo: "Sua única rotina no caixa diário" },
  { valor: "4 camadas", rotulo: "Operadas pela equipe Método Estrato" },
  { valor: "Curva A", rotulo: "Fichas técnicas e CMV monitorados" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      data-layer="SUPERFÍCIE"
      aria-labelledby="hero-titulo"
      className="bg-paper min-h-[100svh] flex flex-col justify-between pt-[var(--header-h)]"
    >
      <div className="arch-shell flex-1 flex flex-col justify-between py-7 md:py-10 lg:py-12">
        {/* Barra superior de coordenadas arquitetônicas */}
        <div className="hidden md:flex items-center justify-between pb-5 border-b border-hairline">
          <p className="eyebrow text-ink-muted m-0">
            Arquitetura de Lucro · Cafeterias, confeitarias &amp; padarias artesanais
          </p>
          <p className="eyebrow text-ink-subtle m-0 tnum">
            SERVIÇO OPERADO PELA EQUIPE · COTA 0.0M
          </p>
        </div>

        {/* Grid principal assimétrico */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto py-4 md:py-8">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="md:hidden eyebrow text-accent mb-3">
              Arquitetura de Lucro · Cafeterias &amp; confeitarias
            </p>

            <h1 id="hero-titulo" className="h1-hero text-ink mb-5 md:mb-7">
              A equipe cuida do seu lucro.{" "}
              <span className="block mt-1">
                <em className="text-accent">Você cuida do balcão.</em>
              </span>
            </h1>

            <p className="measure text-ink-muted text-base md:text-[1.125rem] leading-relaxed mb-7 md:mb-9">
              Não é mais um software para você operar sozinho. Nossa equipe constrói as fichas técnicas da sua Curva A, vigia o CMV real e entrega as decisões prontas todo mês com a Estela. Você só lança o fechamento do dia em 3 minutos.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
              <Cta accent origem="hero">
                Agendar diagnóstico no WhatsApp
              </Cta>
              <a
                href="#metodo"
                className="inline-flex items-center gap-2 min-h-11 font-mono text-xs uppercase tracking-[0.11em] text-ink-muted link-quiet no-underline"
              >
                Explorar as 4 camadas <span aria-hidden="true">↓</span>
              </a>
            </div>

            <p className="mt-3 text-xs text-ink-subtle">
              Atendimento consultivo direto · Proposta sob medida após diagnóstico da operação
            </p>

            {/* Coordenadas de síntese na base da coluna editorial */}
            <dl className="mt-9 md:mt-12 pt-6 border-t border-hairline grid grid-cols-3 gap-4 md:gap-8 m-0">
              {METRICAS_CAPA.map(({ valor, rotulo }) => (
                <div key={valor}>
                  <dt className="font-serif text-xl md:text-2xl text-ink leading-none mb-1.5">
                    {valor}
                  </dt>
                  <dd className="m-0 text-xs leading-snug text-ink-muted">
                    {rotulo}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Moldura fotográfica arquitetônica limpa (sem adesivo defensivo na foto) */}
          <div className="lg:col-span-5 -mx-5 sm:mx-0">
            <figure className="m-0">
              <div className="relative w-full overflow-hidden bg-surface aspect-[4/3] sm:aspect-[4/4.6] lg:aspect-[3/3.8] border border-hairline rounded-[2px]">
                <Image
                  src="/images/hero-balcao.webp"
                  alt="Barista de avental de linho preparando extração de espresso em bancada de pedra travertino e aço escovado sob luz natural da manhã"
                  fill
                  preload
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="px-5 sm:px-0 pt-3 flex items-center justify-between gap-4 font-mono text-[10.5px] tracking-[0.09em] uppercase text-ink-subtle">
                <span>FIG. 01 — PRECISÃO DO BALCÃO AO CAIXA</span>
                <span className="tnum text-accent">CURVA A · DRE</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
