const sem = [
  "Planilha desatualizada — ou nenhum controle",
  'CMV estimado “no olho”',
  "Resultado só no fechamento do mês",
  "Preço definido no feeling",
  "Reajuste de insumo descoberto tarde",
  "Crescimento na tentativa, sem plano",
];

const com = [
  "Fechamento diário em 3 minutos",
  "CMV real, por produto, sempre atualizado",
  "Dashboard com resultado em tempo real",
  "Precificação com margem calculada",
  "Alerta automático de variação de custo",
  "Plano de crescimento com a Estela",
];

function XIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0 text-[#4CAF6E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export default function ComparativoSection() {
  return (
    <section className="py-20 md:py-28" id="comparativo">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-[#F2F0E9] text-center mb-3 reveal">
          O que muda com o Método Estrato.
        </h2>
        <p className="text-[#8B8A85] text-center text-lg mb-12 reveal reveal-d1">
          A diferença entre decidir com dado e decidir no escuro.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Sem */}
          <div className="border border-red-900/30 rounded-xl p-6 bg-[#272A2E] reveal">
            <div className="flex items-center gap-2 text-red-400 font-semibold mb-5 text-sm">
              <XIcon /> Sem Método Estrato
            </div>
            <ul className="space-y-3">
              {sem.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[#8B8A85] text-sm">
                  <XIcon /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Com */}
          <div className="border border-[#4CAF6E]/20 rounded-xl p-6 bg-[#272A2E] reveal reveal-d1">
            <div className="flex items-center gap-2 text-[#4CAF6E] font-semibold mb-5 text-sm">
              <CheckIcon /> Com Método Estrato
            </div>
            <ul className="space-y-3">
              {com.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[#F2F0E9] text-sm">
                  <CheckIcon /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
