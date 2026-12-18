import Image from "next/image";
import Reveal from "./RevealWrapper";

const PONTOS_CEGOS = [
  {
    num: "01",
    nome: "Preço",
    desc: "O custo subiu e o preço não acompanhou.",
    img: "/images/camada-02-financeiro.webp",
    alt: "Balcão de pedra travertino com caderno encadernado em linho, caneta e xícara de café",
  },
  {
    num: "02",
    nome: "Receita",
    desc: "A porção servida fugiu da ficha técnica.",
    img: "/images/camada-01-operacional.webp",
    alt: "Barista pesando grãos de café torrado em balança digital de precisão sobre bancada de madeira",
  },
  {
    num: "03",
    nome: "Compra",
    desc: "Insumo caro, fornecedor errado ou estoque além do necessário.",
    img: "/images/camada-03-resultado.webp",
    alt: "Camadas de grãos de café e minerais representando a estrutura de custos de insumos",
  },
  {
    num: "04",
    nome: "Perda",
    desc: "Vitrine, regulagem do moedor, validade, leite descartado.",
    img: "/images/camada-04-crescimento.webp",
    alt: "Salão e vitrine de cafeteria iluminada sob luz natural da manhã",
  },
];

export default function CamadasSection() {
  return (
    <section
      id="pontos-cegos"
      data-layer="PONTOS CEGOS"
      aria-labelledby="pontos-cegos-titulo"
      className="bg-surface hairline-top"
    >
      <div className="arch-shell pt-20 pb-12 md:pt-[132px] md:pb-16">
        <Reveal className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent mb-4">Diagnóstico de margem</p>
            <h2 id="pontos-cegos-titulo" className="h2-lg text-ink m-0">
              Os 4 pontos cegos da margem
            </h2>
          </div>
          <p className="lg:col-span-5 text-ink-muted m-0">
            A margem de uma cafeteria escapa por quatro pontos que o dono raramente enxerga sozinho.
          </p>
        </Reveal>
      </div>

      <div className="arch-shell pb-20 md:pb-[128px] flex flex-col gap-7 md:gap-10">
        {PONTOS_CEGOS.map(({ num, nome, desc, img, alt }) => (
          <article
            key={num}
            className="camada"
            data-layer={`PONTO CEGO ${num}`}
            aria-labelledby={`ponto-cego-${num}`}
          >
            <div className="camada-head flex items-center justify-between gap-4 px-5 md:px-8 border-b border-hairline">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="font-mono text-xs font-medium text-accent tnum"
                  aria-hidden="true"
                >
                  {num}
                </span>
                <span className="h-3 w-px bg-hairline" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink">
                  {nome}
                </span>
              </div>
              <span className="eyebrow text-ink-muted text-right whitespace-nowrap text-[10px] md:text-[11px]">
                Ponto cego {num}
              </span>
            </div>

            <div className="grid md:grid-cols-12">
              <div className="relative w-full overflow-hidden bg-surface aspect-[16/10] md:aspect-auto md:min-h-[340px] lg:min-h-[360px] md:col-span-5 border-b md:border-b-0 md:border-r border-hairline">
                <Image
                  src={img}
                  alt={alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1280px) 520px, (min-width: 768px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 lg:p-12 flex flex-col justify-center gap-4">
                <span
                  className="font-serif italic text-4xl text-accent leading-none"
                  aria-hidden="true"
                >
                  {num}
                </span>
                <h3
                  id={`ponto-cego-${num}`}
                  className="font-serif text-3xl lg:text-4xl leading-tight text-ink m-0"
                >
                  {nome}
                </h3>
                <p className="m-0 max-w-[46ch] text-lg md:text-xl text-ink-muted leading-relaxed">
                  {desc}
                </p>
              </div>
            </div>
          </article>
        ))}
        <div aria-hidden="true" className="h-[12vh] md:h-[16vh]" />
      </div>
    </section>
  );
}
