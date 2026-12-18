import Reveal from "./RevealWrapper";

const ETAPAS = [
  {
    num: "01",
    nome: "Mapear",
    quando: "mês 1",
    desc: "Calculamos o custo real dos 20 itens que mais vendem e definimos a margem-alvo de cada um.",
  },
  {
    num: "02",
    nome: "Medir",
    quando: "todo mês",
    desc: "Você manda as notas no WhatsApp e a contagem do estoque. A gente compara o custo previsto com o real.",
  },
  {
    num: "03",
    nome: "Corrigir",
    quando: "todo mês",
    desc: "Você recebe a leitura dos 4 pontos cegos e 3 ajustes priorizados, com responsável e data.",
  },
  {
    num: "04",
    nome: "Acompanhar",
    quando: "contínuo",
    desc: "Alerta quando a margem de um item cai, fechamento do mês até o dia 5 e uma conversa de 30 minutos.",
  },
];

export default function ComoFuncionaSection() {
  return (
    <section
      id="como-funciona"
      data-layer="COMO FUNCIONA"
      aria-labelledby="como-funciona-titulo"
      className="bg-paper hairline-top"
    >
      <div className="arch-shell py-24 md:py-[136px]">
        <Reveal className="mb-14 md:mb-20">
          <p className="eyebrow text-accent mb-4">Como funciona</p>
          <h2 id="como-funciona-titulo" className="h2-lg text-ink m-0">
            O método em 4 etapas
          </h2>
        </Reveal>

        <ol className="list-none p-0 m-0 vline md:border-l-0 md:pl-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:border-y md:border-hairline">
          {ETAPAS.map(({ num, nome, quando, desc }, i) => (
            <Reveal
              as="li"
              key={num}
              delayMs={i * 80}
              className={`py-8 md:py-11 flex flex-col justify-between gap-6 ${
                i > 0 ? "border-t border-hairline" : ""
              } ${i >= 2 ? "md:border-t md:border-hairline lg:border-t-0" : "md:border-t-0"} ${
                i % 2 === 1 ? "md:border-l md:pl-8" : ""
              } ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i < 3 ? "lg:pr-8" : ""}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="font-serif italic text-3xl leading-none text-accent"
                  aria-hidden="true"
                >
                  {num}
                </span>
                <span className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-ink-subtle">
                  {quando}
                </span>
              </div>
              <div>
                <h3 className="font-serif text-2xl leading-snug text-ink mb-2.5">
                  {nome}
                </h3>
                <p className="m-0 text-ink-muted text-[0.95rem] leading-relaxed">
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10 pt-6 hairline-top">
          <p className="m-0 text-sm md:text-base text-ink">
            <strong className="font-medium">O que fica com você:</strong> mandar as notas, contar o estoque dos itens principais uma vez por mês e decidir os ajustes.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
