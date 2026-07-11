const segmentos = [
  {
    name: "Cafeterias",
    desc: "Do espresso ao método, cada extração com custo conhecido e margem calculada.",
    tag: "Onde tudo começou",
    destaque: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M4 9h13a3 3 0 0 1 0 6h-1" />
        <path d="M4 9v6a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V9" />
        <path d="M8 2c-.5 1 0 1.5-1 3M12 2c-.5 1 0 1.5-1 3" />
      </svg>
    ),
  },
  {
    name: "Padarias artesanais",
    desc: "Fermentação longa, insumo caro, margem apertada. Cada grama de farinha tem que justificar o preço.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M6 10c0-3.5 2.7-6 6-6s6 2.5 6 6" />
        <path d="M4 10h16l-1.2 8.4a2 2 0 0 1-2 1.6H7.2a2 2 0 0 1-2-1.6L4 10Z" />
        <path d="M9 14h6" />
      </svg>
    ),
  },
  {
    name: "Docerias & confeitarias",
    desc: "Fichas técnicas complexas e sazonalidade forte pedem controle de custo por receita.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 3c1.5 0 2 1.2 2 2s-.7 1.6-.7 2.4c0 .6.4 1 1 1 .8 0 1.5-.6 2.2-.6 1 0 1.5.8 1.5 1.7 0 1-.7 1.5-1 2.5H7c-.3-1-1-1.5-1-2.5 0-.9.5-1.7 1.5-1.7.7 0 1.4.6 2.2.6.6 0 1-.4 1-1C10.7 8.6 10 8.2 10 7.2c0-.9.5-1.9 2-1.9Z" />
        <path d="M5 12h14l-1 7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2l-1-7Z" />
      </svg>
    ),
  },
  {
    name: "Bistrôs & brunch",
    desc: "Cardápio enxuto e experiência premium exigem saber exatamente o que dá lucro.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M7 3v7a2 2 0 0 0 2 2v9M7 3v9M9 3v9M17 3c-1.7 0-3 1.8-3 4s1 4 1 4v11" />
      </svg>
    ),
  },
];

export default function SegmentosSection() {
  return (
    <section className="py-20 md:py-28 bg-[#272A2E]" id="segmentos">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-[#F2F0E9] text-center mb-4 reveal">
          Nascido no café.<br />Feito para o balcão.
        </h2>
        <p className="text-[#8B8A85] text-center text-lg leading-relaxed max-w-2xl mx-auto mb-12 reveal reveal-d1">
          O Método Estrato foi construído dentro da realidade das cafeterias — mas a lógica das camadas funciona para qualquer negócio de alimentação artesanal onde ficha técnica, CMV e margem decidem o jogo.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {segmentos.map(({ name, desc, tag, destaque, icon }, i) => (
            <div
              key={name}
              className={`rounded-xl p-5 border transition-colors reveal${i > 0 ? ` reveal-d${i}` : ""} ${
                destaque
                  ? "border-[#C16B45]/40 bg-[#C16B45]/5"
                  : "border-[#2E3237] bg-[#1F2124] hover:border-[#C16B45]/20"
              }`}
            >
              <div className={`mb-4 ${destaque ? "text-[#C16B45]" : "text-[#8B8A85]"}`}>
                {icon}
              </div>
              <h3 className="text-[#F2F0E9] font-semibold text-base mb-2">{name}</h3>
              <p className="text-[#8B8A85] text-sm leading-relaxed mb-3">{desc}</p>
              {tag && (
                <span className="font-mono text-[#C16B45] text-[10px] tracking-wider uppercase">
                  {tag}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
