import Reveal from "./RevealWrapper";
import Cta from "./Cta";
import { APP_CRIAR_CONTA_URL } from "./contato";

const ENTREGAS = [
  "Fichas técnicas da Curva A, montadas pela equipe",
  "Monitoramento contínuo do CMV por produto",
  "Alertas da Estela por e-mail a cada variação de custo",
  "Laudo mensal de margem com o que ajustar",
];

export default function PlanosSection() {
  return (
    <section id="planos" aria-labelledby="planos-titulo" className="bg-paper">
      <Reveal className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <p className="eyebrow text-ink-muted mb-5">Modelo de contratação</p>
        <h2 id="planos-titulo" className="text-ink mb-6 max-w-3xl">
          Contrate o resultado, não mais uma <em>ferramenta.</em>
        </h2>
        <p className="measure text-ink-muted mb-16">
          Na Controladoria de Margem, a equipe Método Estrato faz o trabalho técnico e você recebe o laudo pronto. O valor depende do tamanho da sua operação e é definido depois do diagnóstico.
        </p>

        <div className="grid md:grid-cols-2 gap-14 md:gap-20">
          <div>
            <p className="eyebrow text-terracota mb-4">Controladoria de Margem</p>
            <p className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-[-0.02em] text-ink mb-6">
              Proposta após <em>diagnóstico</em>
            </p>
            <p className="text-ink-muted mb-3">
              Tudo começa com uma conversa pelo WhatsApp: você conta como a sua operação funciona e a equipe entende onde a margem pode estar escapando.
            </p>
            <p className="text-ink-muted mb-8">Só depois disso chega a proposta, com valor e condições definidos em contrato.</p>
            <Cta />
            <p className="mt-4 text-sm text-ink-muted">Dados protegidos — LGPD</p>
          </div>

          <ul className="flex flex-col self-end">
            {ENTREGAS.map((f, i) => (
              <li key={f} className="hairline-top last:border-b last:border-hairline py-5 flex gap-5 text-ink">
                <span className="eyebrow text-terracota pt-1">0{i + 1}</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Opção secundária: só uma linha de 1px a separa */}
        <div className="hairline-top mt-20 pt-8 max-w-2xl">
          <h3 className="text-ink font-semibold text-base mb-2">Prefere fazer tudo por conta própria?</h3>
          <p className="text-ink-muted text-base mb-3">
            A plataforma também está disponível no modo faça você mesmo: você cadastra as fichas técnicas e acompanha os números sozinho, sem a equipe.
          </p>
          <a href={APP_CRIAR_CONTA_URL} className="link-quiet underline inline-flex items-center min-h-12 text-base">
            Assinar só a plataforma →
          </a>
        </div>
      </Reveal>
    </section>
  );
}
