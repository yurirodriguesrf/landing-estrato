import Reveal from "./RevealWrapper";

const ETAPAS = [
  {
    num: "01",
    nome: "Começar",
    quando: "após o pagamento",
    desc: "Pagamento confirmado, a operação começa. Você envia cardápio, notas, receitas e relatório de vendas.",
  },
  {
    num: "02",
    nome: "Mapear",
    quando: "até 90 dias",
    desc: "Montamos as fichas pelos itens que mais vendem. O restante do cardápio entra em etapas.",
  },
  {
    num: "03",
    nome: "Medir",
    quando: "todo mês",
    desc: "Você envia as notas no WhatsApp e conta o estoque principal. Comparamos o previsto com o real.",
  },
  {
    num: "04",
    nome: "Corrigir",
    quando: "todo mês",
    desc: "Até o dia 5, você recebe 3 ajustes por ordem de prioridade. No Platinum, eles viram plano de ação acompanhado.",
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
            Do pagamento ao primeiro ajuste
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
            <strong className="font-medium">O que fica com você:</strong> enviar notas e relatório de vendas, contar o estoque principal (duas vezes no primeiro mês, depois uma) e decidir os ajustes.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
