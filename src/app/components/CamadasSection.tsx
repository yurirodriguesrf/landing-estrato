import Image from "next/image";
import Reveal from "./RevealWrapper";

const CAMADAS = [
  {
    num: "01",
    nome: "Cardápio",
    pergunta: "Quanto sobra em cada item?",
    planos: "Prime e Platinum",
    pontos: [
      ["Preço", "O custo subiu e o preço não acompanhou."],
      ["Receita", "A porção servida saiu da ficha técnica."],
    ],
    entrega: "Ficha e custo de cada item, atualizados pelas suas notas.",
    img: "/images/camada-02-financeiro.webp",
    alt: "Balcão de pedra travertino com caderno encadernado em linho, caneta e xícara de café",
  },
  {
    num: "02",
    nome: "Estoque",
    pergunta: "O que se compra e o que se usa batem?",
    planos: "Prime e Platinum",
    pontos: [
      ["Compra", "Insumo mais caro, que rende menos ou comprado além do uso."],
      ["Perda", "Vitrine, moedor, validade, leite descartado."],
    ],
    entrega: "Contagem mensal e comparação entre o previsto e o real.",
    img: "/images/camada-01-operacional.webp",
    alt: "Barista pesando grãos de café torrado em balança digital de precisão sobre bancada de madeira",
  },
  {
    num: "03",
    nome: "Resultado",
    pergunta: "Quanto sobrou no mês?",
    planos: "Platinum",
    pontos: [],
    entrega: "Resultado do mês, com as despesas, e quanto a loja precisa vender para pagar as contas.",
    img: "/images/camada-03-resultado.webp",
    alt: "Camadas de grãos de café e minerais em corte",
  },
  {
    num: "04",
    nome: "Direção",
    pergunta: "O que fazer agora, e foi feito?",
    planos: "Platinum",
    pontos: [],
    entrega: "Metas do mês e plano de ação com responsável e prazo, revisto a cada 15 dias.",
    img: "/images/camada-04-crescimento.webp",
    alt: "Salão e vitrine de cafeteria iluminada sob luz natural da manhã",
  },
];

export default function CamadasSection() {
  return (
    <section
      id="camadas"
      data-layer="CAMADAS"
      aria-labelledby="camadas-titulo"
      className="bg-surface hairline-top"
    >
      <div className="arch-shell pt-20 pb-12 md:pt-[132px] md:pb-16">
        <Reveal className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent mb-4">As camadas</p>
            <h2 id="camadas-titulo" className="h2-lg text-ink m-0">
              Quatro camadas, do cardápio à decisão
            </h2>
          </div>
          <p className="lg:col-span-5 text-ink-muted m-0">
            Estrato é uma camada de terreno. Na superfície está o faturamento, que todo mundo vê. Cada nível abaixo responde a uma pergunta que o de cima deixa aberta.
          </p>
        </Reveal>
      </div>

      <div className="arch-shell pb-20 md:pb-[128px] flex flex-col gap-7 md:gap-10">
        {CAMADAS.map(({ num, nome, pergunta, planos, pontos, entrega, img, alt }) => (
          <article
            key={num}
            className="camada"
            data-layer={`CAMADA ${num}`}
            aria-labelledby={`camada-${num}`}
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
                {planos}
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
                  id={`camada-${num}`}
                  className="font-serif text-3xl lg:text-4xl leading-tight text-ink m-0"
                >
                  {nome}
                </h3>
                <p className="m-0 max-w-[46ch] text-lg md:text-xl text-ink leading-relaxed">
                  {pergunta}
                </p>
                {pontos.length > 0 && (
                  <dl className="m-0 flex flex-col gap-2">
                    {pontos.map(([titulo, texto]) => (
                      <div key={titulo} className="text-[0.95rem] leading-relaxed">
                        <dt className="inline font-medium text-accent">{titulo}: </dt>
                        <dd className="inline m-0 text-ink-muted">{texto}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <p className="m-0 pt-4 border-t border-hairline text-[0.95rem] text-ink-muted leading-relaxed">
                  {entrega}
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
