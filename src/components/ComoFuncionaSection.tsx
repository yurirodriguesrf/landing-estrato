const steps = [
  {
    num: "1",
    title: "Crie sua conta",
    desc: "14 dias grátis, sem cartão. O guia de início te acompanha etapa por etapa.",
  },
  {
    num: "2",
    title: "Cadastre produtos e custos",
    desc: "Fichas técnicas com insumos reais. O sistema calcula o CMV de cada item.",
  },
  {
    num: "3",
    title: "Feche o dia em 3 minutos",
    desc: "Faturamento, formas de pagamento e pronto. O hábito que alimenta tudo.",
  },
  {
    num: "4",
    title: "Receba a análise da Estela",
    desc: "Insight semanal no e-mail, laudo completo todo mês. Sem precisar ir buscar.",
  },
];

export default function ComoFuncionaSection() {
  return (
    <section className="py-20 md:py-28 bg-[#272A2E]" id="como-funciona">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-[#F2F0E9] text-center mb-14 reveal">
          Do cadastro ao primeiro CMV real<br />em poucos minutos.
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map(({ num, title, desc }, i) => (
            <div key={num} className={`reveal${i > 0 ? ` reveal-d${i}` : ""}`}>
              <div className="w-10 h-10 rounded-full border-2 border-[#C16B45] flex items-center justify-center font-mono text-[#C16B45] font-semibold text-sm mb-4">
                {num}
              </div>
              <h3 className="text-[#F2F0E9] font-semibold text-base mb-2">{title}</h3>
              <p className="text-[#8B8A85] text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
