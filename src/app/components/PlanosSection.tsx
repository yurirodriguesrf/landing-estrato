import Reveal from "./RevealWrapper";
import { WHATSAPP_DIAGNOSTICO_URL, APP_CRIAR_CONTA_URL } from "./contato";

// O que a equipe entrega na Controladoria de Margem
const FEATURES = [
  "Fichas técnicas dos produtos mais vendidos (Curva A), montadas pela equipe",
  "CMV real por produto, acompanhado todo mês",
  "Laudo mensal de margem com o que ajustar",
  "Painel com DRE e despesas sempre à mão",
  "Alertas automáticos de variação de custo",
  "Insights semanais da Estela por e-mail",
  "Atendimento direto com a equipe pelo WhatsApp",
  "Sua parte: fechamento do dia em cerca de 3 minutos",
];

export default function PlanosSection() {
  return (
    <section id="planos" aria-labelledby="planos-titulo" className="bg-paper hairline-top">
      <Reveal className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <p className="eyebrow text-ink-muted mb-4">Modelo de contratação</p>
        <h2 id="planos-titulo" className="text-ink mb-5 max-w-3xl">
          Contrate o resultado, não mais uma <em>ferramenta.</em>
        </h2>
        <p className="measure text-ink-muted mb-12">
          Na Controladoria de Margem, a equipe Método Estrato faz o trabalho técnico e você recebe o laudo pronto. O valor depende do tamanho da sua operação e é definido depois do diagnóstico.
        </p>

        <div className="bg-surface border border-hairline rounded-lg p-6 md:p-10 grid md:grid-cols-2 gap-10">
          <div>
            <p className="eyebrow text-terracota mb-3">Controladoria de Margem</p>
            <p className="font-serif text-3xl md:text-4xl leading-tight text-ink mb-4">Proposta após diagnóstico</p>
            <p className="text-ink-muted mb-3">
              Primeiro o diagnóstico, depois a proposta. Tudo começa com uma conversa pelo WhatsApp: você conta como a sua operação funciona e a equipe entende onde a margem pode estar escapando.
            </p>
            <p className="text-ink-muted mb-8">Só depois disso chega a proposta, com valor e condições definidos em contrato.</p>
            <a
              href={WHATSAPP_DIAGNOSTICO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full sm:w-auto"
            >
              Quero um diagnóstico
            </a>
            <p className="mt-4 text-sm text-ink-muted">Dados protegidos — LGPD</p>
          </div>
          <ul className="flex flex-col">
            {FEATURES.map((f) => (
              <li key={f} className="hairline-top first:border-t-0 py-3 text-ink text-base">
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Opção secundária, com peso visual menor */}
        <div className="mt-8 border border-hairline rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-xl">
            <h3 className="text-ink font-semibold text-base mb-1">Prefere fazer tudo por conta própria?</h3>
            <p className="text-ink-muted text-base">
              A plataforma também está disponível no modo faça você mesmo: você cadastra as fichas técnicas e acompanha os números sozinho, sem a equipe.
            </p>
          </div>
          <a href={APP_CRIAR_CONTA_URL} className="btn btn-secondary flex-shrink-0">
            Assinar só a plataforma
          </a>
        </div>
      </Reveal>
    </section>
  );
}
