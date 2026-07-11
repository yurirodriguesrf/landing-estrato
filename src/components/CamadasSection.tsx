const camadas = [
  {
    num: "01",
    label: "CAMADA 01 · FUNDAÇÃO",
    name: "Operacional",
    desc: "A fundação de tudo. Sem conhecer o custo real de cada produto, qualquer análise financeira é imprecisa. Aqui o sistema aprende o que sua cafeteria produz e quanto cada item verdadeiramente custa.",
    frase: '"Sem ficha técnica precisa, qualquer análise financeira é um palpite."',
    tags: ["Fornecedores", "Insumos com histórico de custo", "Fichas técnicas", "Parâmetros de extração", "Produtos do cardápio"],
  },
  {
    num: "02",
    label: "CAMADA 02 · DISCIPLINA",
    name: "Financeiro",
    desc: "A disciplina que sustenta o negócio. Com base operacional sólida, o controle financeiro vira uma rotina de 3 minutos por dia.",
    frase: '"O fechamento de 3 minutos por dia é o hábito que separa quem sobrevive de quem cresce."',
    tags: ["Fechamento diário", "Formas de pagamento", "Despesas por categoria", "DRE gerencial", "Metas mensais"],
  },
  {
    num: "03",
    label: "CAMADA 03 · INTELIGÊNCIA",
    name: "Resultado",
    desc: "A inteligência que transforma dado em decisão. CMV real por produto, alertas automáticos e o laudo da Estela — a IA que lê os números e diz o que fazer.",
    frase: '"O resultado não é só um número. É o diagnóstico que orienta o próximo movimento."',
    tags: ["Dashboard de indicadores", "CMV real", "Alertas automáticos", "Laudo mensal Estela", "Insights semanais por e-mail"],
  },
  {
    num: "04",
    label: "CAMADA 04 · ESTRATÉGIA",
    name: "Crescimento",
    desc: "A estratégia que só é possível com as três camadas anteriores funcionando. Quando operação, financeiro e resultado estão alinhados, a pergunta muda: não é mais “quanto sobrou?” — é “como crescer com sustentabilidade?”",
    frase: '"Crescer sem base é construir sobre areia. Com as camadas alinhadas, escalar vira estratégia."',
    tags: ["Plano de crescimento personalizado", "Reunião estratégica mensal", "Simulação de cenários", "Consultoria especializada"],
  },
];

export default function CamadasSection() {
  return (
    <section className="py-20 md:py-28 bg-[#272A2E]" id="camadas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <span className="font-mono text-[#C16B45] text-xs tracking-widest uppercase block mb-3 reveal">
          O método
        </span>
        <h2 className="font-serif text-4xl md:text-5xl text-[#F2F0E9] mb-4 reveal">
          Gestão em Camadas.<br />Uma base para cada decisão.
        </h2>
        <p className="text-[#8B8A85] text-lg leading-relaxed max-w-2xl mb-16 reveal reveal-d1">
          Não é possível analisar resultado sem controle financeiro. Não é possível controlar finanças sem conhecer a operação. O Método Estrato estrutura essa lógica em quatro camadas interdependentes.
        </p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-[#2E3237]" aria-hidden="true" />

          <div className="flex flex-col gap-12">
            {camadas.map(({ num, label, name, desc, frase, tags }) => (
              <div key={num} className="flex gap-8 reveal">
                {/* Number bubble */}
                <div className="shrink-0 w-10 h-10 rounded-full border border-[#C16B45]/40 bg-[#1F2124] flex items-center justify-center font-mono text-[#C16B45] text-xs font-semibold z-10">
                  {num}
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <div className="font-mono text-[#C16B45] text-[10px] tracking-widest uppercase mb-2">
                    {label}
                  </div>
                  <h3 className="font-serif text-3xl text-[#F2F0E9] mb-3">{name}</h3>
                  <p className="text-[#8B8A85] text-sm leading-relaxed mb-3">{desc}</p>
                  <p className="text-[#F2F0E9]/60 text-sm italic border-l-2 border-[#C16B45]/40 pl-3 mb-4">
                    {frase}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full border border-[#2E3237] text-[#8B8A85] text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
