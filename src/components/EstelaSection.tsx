export default function EstelaSection() {
  return (
    <section className="py-20 md:py-28 bg-[#272A2E]" id="estela">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6 reveal">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#C16B45]/20 text-[#C16B45] font-mono font-semibold text-sm">
                E
              </span>
              <div>
                <div className="text-[#F2F0E9] font-semibold text-sm">Estela</div>
                <div className="text-[#8B8A85] text-xs">Assistente de inteligência artificial</div>
              </div>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl text-[#F2F0E9] mb-6 reveal reveal-d1">
              Análise que entende<br />de cafeteria.
            </h2>
            <p className="text-[#8B8A85] text-base leading-relaxed mb-4 reveal reveal-d2">
              A Estela não é um chatbot genérico. Ela lê os dados reais do seu estabelecimento, cruzando as quatro camadas — operacional, financeiro, resultado e crescimento — para gerar insights que fazem sentido no contexto do seu negócio.
            </p>
            <p className="text-[#8B8A85] text-base leading-relaxed reveal reveal-d3">
              Toda semana, um insight direto no seu e-mail. Todo mês, um laudo completo com diagnóstico e recomendações. Sem precisar ir buscar — o dado vem até você.
            </p>
          </div>

          {/* Right — Email Preview */}
          <div className="reveal reveal-d2">
            <div
              className="rounded-xl border border-[#2E3237] bg-[#1F2124] overflow-hidden"
              role="img"
              aria-label="Exemplo de e-mail semanal enviado pela Estela com resumo de faturamento e um alerta de CMV"
            >
              {/* Email header */}
              <div className="flex items-center justify-between p-4 border-b border-[#2E3237]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#C16B45]/20 text-[#C16B45] font-mono font-semibold text-xs">
                    E
                  </span>
                  <div>
                    <div className="text-[#F2F0E9] text-sm font-medium">Estela · Método Estrato</div>
                    <div className="text-[#8B8A85] text-xs">naoresponda@metodoestrato.com</div>
                  </div>
                </div>
                <div className="font-mono text-[#8B8A85] text-xs">seg, 08:08</div>
              </div>

              {/* Subject */}
              <div className="px-4 py-3 border-b border-[#2E3237] text-[#F2F0E9] font-semibold text-sm">
                Seu insight da semana — Café Aurora
              </div>

              {/* Body */}
              <div className="p-4 text-sm text-[#8B8A85] leading-relaxed space-y-3">
                <p>
                  Boa semana, Pedro. Você faturou R$ 8.420 — 12% acima da semana anterior. Sexta foi seu melhor dia (R$ 1.680). O PIX representou 58% das vendas.
                </p>
                <div className="border border-[#C16B45]/30 bg-[#C16B45]/5 rounded-lg p-3 text-[#F2F0E9]/80">
                  ⚠ Atenção: sua ficha técnica do cappuccino 200ml está há 22 dias sem revisão. CMV teórico em 33,8%, acima da meta de 31%. A diferença equivale a R$ 142 de margem por semana.
                </div>
                <a
                  href="https://metodoestrato.com/criar-conta"
                  className="inline-block px-4 py-2 rounded bg-[#C16B45] text-white text-xs font-medium hover:bg-[#A85A37] transition-colors"
                >
                  Ver no painel →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
