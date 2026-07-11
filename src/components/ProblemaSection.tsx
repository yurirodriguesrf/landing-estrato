const problems = [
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

export default function ProblemaSection() {
  return (
    <section className="py-20 md:py-28" id="problema">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-[#F2F0E9] text-center mb-12 reveal">
          Faturamento alto não é<br />sinônimo de lucro.
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map(({ num, question, text }, i) => (
            <div
              key={num}
              className={`border border-[#2E3237] rounded-xl p-6 bg-[#272A2E] hover:border-[#C16B45]/30 transition-colors reveal${i > 0 ? ` reveal-d${i}` : ""}`}
            >
              <span className="font-mono text-[#C16B45] text-2xl font-semibold">{num}</span>
              <h3 className="text-[#F2F0E9] font-semibold text-lg mt-3 mb-2">{question}</h3>
              <p className="text-[#8B8A85] text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
