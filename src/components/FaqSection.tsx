"use client";

import { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "Preciso ter experiência em gestão financeira para usar?",
    answer:
      "Não. O Método Estrato foi desenhado para donos de cafeteria que não são financistas. O sistema guia você camada por camada, com linguagem clara e sem jargão. A Estela traduz os números em recomendações práticas — você toma a decisão, ela prepara o caminho.",
  },
  {
    id: 2,
    question: "Por que gestão em camadas? Não posso começar pelo resultado?",
    answer:
      "Pode — mas o resultado sem base é um número sem contexto. Sem saber o custo real de cada produto (Camada 01) e sem controle financeiro diário (Camada 02), os indicadores de resultado são imprecisos. As camadas existem para que cada dado construa sobre o anterior. É assim que a gestão deixa de ser reativa e vira estratégica.",
  },
  {
    id: 3,
    question: "Funciona para cafeteria pequena, com pouco movimento?",
    answer:
      "Especialmente para cafeterias pequenas. Quando o volume é baixo, cada ponto percentual de margem importa mais. O Método Estrato ajuda a identificar exatamente onde o dinheiro está indo — e onde ele poderia ficar. O fechamento diário leva 3 minutos, não importa o tamanho da operação.",
  },
  {
    id: 4,
    question: "O que é a Estela e como ela funciona?",
    answer:
      "A Estela é a assistente de inteligência artificial do Método Estrato. Ela analisa os dados das quatro camadas — operacional, financeiro, resultado e crescimento — e transforma isso em insights semanais enviados por e-mail e um laudo mensal completo. Ela não é um chatbot: é uma analista de dados especializada em cafeterias que trabalha nos bastidores para você.",
  },
  {
    id: 5,
    question: "Não tenho cafeteria — funciona para o meu negócio?",
    answer:
      "Se o seu negócio vive de produção artesanal com ficha técnica — padaria, doceria, confeitaria, bistrô, brunch — a lógica das camadas se aplica integralmente. O sistema foi construído dentro da realidade de cafeterias, mas o controle de insumos, CMV por produto e fechamento diário funciona da mesma forma para qualquer operação onde margem se decide no grama e no mililitro.",
  },
  {
    id: 6,
    question: "Meus dados estão seguros?",
    answer:
      "Sim. Seus dados são armazenados com criptografia em trânsito e em repouso, em conformidade com a LGPD. Não vendemos nem compartilhamos seus dados com terceiros para fins comerciais. Os pagamentos são processados com segurança pelo Asaas — não armazenamos dados de cartão de crédito.",
  },
  {
    id: 7,
    question: "Posso cancelar quando quiser?",
    answer:
      "Sim. Sem fidelidade, sem multa, sem burocracia. Você cancela direto no painel a qualquer momento. Acreditamos que, se o sistema entrega valor, você fica. Se não entrega, você não deveria ser obrigado a pagar por ele.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-[#272A2E]" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-[#F2F0E9] text-center mb-3 reveal">
          Dúvidas comuns.
        </h2>
        <p className="text-[#8B8A85] text-center mb-12 reveal reveal-d1">
          Se a sua não estiver aqui, escreva para{" "}
          <a href="mailto:contato@metodoestrato.com" className="text-[#C16B45] hover:underline">
            contato@metodoestrato.com
          </a>
          .
        </p>

        <div className="divide-y divide-[#2E3237]">
          {faqs.map(({ id, question, answer }) => {
            const isOpen = open === id;
            return (
              <div key={id} className="reveal">
                <button
                  className="w-full flex items-start justify-between gap-4 py-5 text-left text-[#F2F0E9] font-medium hover:text-[#C16B45] transition-colors"
                  onClick={() => setOpen(isOpen ? null : id)}
                  aria-expanded={isOpen}
                >
                  <span className="text-base">{question}</span>
                  <span
                    className={`text-[#C16B45] text-xl font-light shrink-0 mt-0.5 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 pb-5" : "max-h-0"}`}
                >
                  <p className="text-[#8B8A85] text-sm leading-relaxed">{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
