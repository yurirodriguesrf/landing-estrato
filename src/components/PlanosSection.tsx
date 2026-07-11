const planos = [
  {
    name: "Plus",
    price: "197",
    desc: "O controle que você precisa, sem o feeling.",
    features: [
      "Dashboard financeiro",
      "CMV por produto",
      "Despesas e DRE",
      "Calculadora de precificação",
      "Produtos ilimitados",
      "1 usuário",
    ],
    destaque: false,
  },
  {
    name: "Premium",
    price: "447",
    desc: "Tudo do Plus com a Estela em campo.",
    badge: "MAIS ESCOLHIDO",
    features: [
      "Tudo do Plus",
      "Laudo mensal da Estela (IA)",
      "Insights semanais por e-mail",
      "Alertas automáticos",
      "Metas e acompanhamento",
      "Até 3 usuários",
    ],
    destaque: true,
  },
  {
    name: "Pro",
    price: "797",
    desc: "Para quem quer escalar com acompanhamento.",
    features: [
      "Tudo do Premium",
      "Onboarding individual com consultor",
      "Revisão trimestral",
      "Até 5 usuários",
    ],
    destaque: false,
  },
  {
    name: "Black",
    price: "1.497",
    desc: "Co-gestão estratégica contínua.",
    features: [
      "Tudo do Pro",
      "Reunião estratégica mensal",
      "Plano de crescimento personalizado",
      "Análises de cenário sob demanda",
    ],
    destaque: false,
  },
];

function CheckIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0 text-[#C16B45]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#C16B45]" aria-hidden="true">
      <path d="M12 2l8 3v6c0 5-3.4 8.4-8 11-4.6-2.6-8-6-8-11V5l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export default function PlanosSection() {
  return (
    <section className="py-20 md:py-28" id="planos">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Garantia */}
        <div className="border border-[#C16B45]/20 rounded-2xl bg-[#272A2E] p-8 mb-16 text-center reveal">
          <ShieldIcon />
          <h2 className="font-serif text-3xl text-[#F2F0E9] mt-4 mb-3">Comece sem risco.</h2>
          <p className="text-[#8B8A85] text-base max-w-lg mx-auto mb-6">
            Você só assina se enxergar valor real na operação do seu negócio. Sem burocracia para sair, sem multa, sem letra miúda.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-[#8B8A85]">
            {["14 dias grátis", "Sem cartão de crédito", "Cancele quando quiser", "Pagamento seguro via Asaas"].map((p) => (
              <span key={p} className="flex items-center gap-1.5">
                <CheckIcon /> {p}
              </span>
            ))}
          </div>
        </div>

        <h2 className="font-serif text-4xl md:text-5xl text-[#F2F0E9] text-center mb-3 reveal">
          Escolha sua camada de entrada.
        </h2>
        <p className="text-[#8B8A85] text-center text-lg mb-12 reveal reveal-d1">
          Cada plano inclui tudo do anterior. Comece pela base — ou vá direto para onde a Estela entra em campo no primeiro mês.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {planos.map(({ name, price, desc, badge, features, destaque }, i) => (
            <div
              key={name}
              className={`relative rounded-xl border p-6 flex flex-col reveal${i > 0 ? ` reveal-d${i}` : ""} ${
                destaque
                  ? "border-[#C16B45] bg-[#272A2E]"
                  : "border-[#2E3237] bg-[#272A2E] hover:border-[#C16B45]/30"
              } transition-colors`}
            >
              {badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#C16B45] text-white font-mono text-[10px] tracking-widest uppercase">
                  {badge}
                </span>
              )}
              <h3 className="text-[#F2F0E9] font-semibold text-lg mb-1">{name}</h3>
              <div className="font-mono text-[#F2F0E9] text-3xl font-bold mb-1">
                R$ <span>{price}</span>
                <span className="text-[#8B8A85] text-sm font-normal">/mês</span>
              </div>
              <p className="text-[#8B8A85] text-sm mb-5">{desc}</p>
              <ul className="space-y-2 flex-1 mb-6">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[#8B8A85] text-sm">
                    <CheckIcon /> {f}
                  </li>
                ))}
              </ul>
              <a
                href="https://metodoestrato.com/criar-conta"
                className={`w-full text-center py-2.5 rounded font-medium text-sm transition-colors ${
                  destaque
                    ? "bg-[#C16B45] hover:bg-[#A85A37] text-white"
                    : "border border-[#C16B45] text-[#C16B45] hover:bg-[#C16B45] hover:text-white"
                }`}
              >
                Começar grátis →
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-[#8B8A85] text-sm reveal">
          14 dias de avaliação gratuita · Sem cartão de crédito · Cancele quando quiser
        </p>
      </div>
    </section>
  );
}
