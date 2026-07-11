import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
        <Card className="border-[#C16B45]/20 mb-16 text-center reveal">
          <CardContent className="p-8">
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
          </CardContent>
        </Card>

        <h2 className="font-serif text-4xl md:text-5xl text-[#F2F0E9] text-center mb-3 reveal">
          Escolha sua camada de entrada.
        </h2>
        <p className="text-[#8B8A85] text-center text-lg mb-12 reveal reveal-d1">
          Cada plano inclui tudo do anterior. Comece pela base — ou vá direto para onde a Estela entra em campo no primeiro mês.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {planos.map(({ name, price, desc, badge, features, destaque }, i) => (
            <Card
              key={name}
              className={cn(
                "relative flex flex-col transition-colors reveal",
                i > 0 && `reveal-d${i}`,
                destaque
                  ? "border-[#C16B45] shadow-[0_0_0_1px_#C16B45,0_8px_32px_#C16B4520]"
                  : "hover:border-[#C16B45]/30"
              )}
            >
              {badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#C16B45] text-white font-mono text-[10px] tracking-widest uppercase whitespace-nowrap">
                  {badge}
                </span>
              )}

              <CardHeader>
                <CardTitle className="text-lg">{name}</CardTitle>
                <div className="font-mono text-[#F2F0E9] text-3xl font-bold leading-none">
                  R$ <span>{price}</span>
                  <span className="text-[#8B8A85] text-sm font-normal">/mês</span>
                </div>
                <CardDescription>{desc}</CardDescription>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-2">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[#8B8A85] text-sm">
                      <CheckIcon /> {f}
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  asChild
                  variant={destaque ? "default" : "outline"}
                  className="w-full"
                >
                  <a href="https://metodoestrato.com/criar-conta">Começar grátis →</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <p className="text-center text-[#8B8A85] text-sm reveal">
          14 dias de avaliação gratuita · Sem cartão de crédito · Cancele quando quiser
        </p>
      </div>
    </section>
  );
}
