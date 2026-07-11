"use client";

import { useState, useRef, useEffect } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "1",
    question: "Preciso ter experiência em gestão financeira para usar?",
    answer:
      "Não. O Método Estrato foi desenhado para donos de cafeteria que não são financistas. O sistema guia você camada por camada, com linguagem clara e sem jargão. A Estela traduz os números em recomendações práticas — você toma a decisão, ela prepara o caminho.",
  },
  {
    id: "2",
    question: "Por que gestão em camadas? Não posso começar pelo resultado?",
    answer:
      "Pode — mas o resultado sem base é um número sem contexto. Sem saber o custo real de cada produto (Camada 01) e sem controle financeiro diário (Camada 02), os indicadores de resultado são imprecisos. As camadas existem para que cada dado construa sobre o anterior. É assim que a gestão deixa de ser reativa e vira estratégica.",
  },
  {
    id: "3",
    question: "Funciona para cafeteria pequena, com pouco movimento?",
    answer:
      "Especialmente para cafeterias pequenas. Quando o volume é baixo, cada ponto percentual de margem importa mais. O Método Estrato ajuda a identificar exatamente onde o dinheiro está indo — e onde ele poderia ficar. O fechamento diário leva 3 minutos, não importa o tamanho da operação.",
  },
  {
    id: "4",
    question: "O que é a Estela e como ela funciona?",
    answer:
      "A Estela é a assistente de inteligência artificial do Método Estrato. Ela analisa os dados das quatro camadas — operacional, financeiro, resultado e crescimento — e transforma isso em insights semanais enviados por e-mail e um laudo mensal completo. Ela não é um chatbot: é uma analista de dados especializada em cafeterias que trabalha nos bastidores para você.",
  },
  {
    id: "5",
    question: "Não tenho cafeteria — funciona para o meu negócio?",
    answer:
      "Se o seu negócio vive de produção artesanal com ficha técnica — padaria, doceria, confeitaria, bistrô, brunch — a lógica das camadas se aplica integralmente. O sistema foi construído dentro da realidade de cafeterias, mas o controle de insumos, CMV por produto e fechamento diário funciona da mesma forma para qualquer operação onde margem se decide no grama e no mililitro.",
  },
  {
    id: "6",
    question: "Meus dados estão seguros?",
    answer:
      "Sim. Seus dados são armazenados com criptografia em trânsito e em repouso, em conformidade com a LGPD. Não vendemos nem compartilhamos seus dados com terceiros para fins comerciais. Os pagamentos são processados com segurança pelo Asaas — não armazenamos dados de cartão de crédito.",
  },
  {
    id: "7",
    question: "Posso cancelar quando quiser?",
    answer:
      "Sim. Sem fidelidade, sem multa, sem burocracia. Você cancela direto no painel a qualquer momento. Acreditamos que, se o sistema entrega valor, você fica. Se não entrega, você não deveria ser obrigado a pagar por ele.",
  },
];

function AccordionItem({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false);
  const answerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const answer = answerRef.current;
    const inner = innerRef.current;
    if (!answer || !inner) return;
    if (open) {
      answer.style.height = inner.scrollHeight + "px";
      const onEnd = (e: TransitionEvent) => {
        if (e.propertyName !== "height") return;
        answer.style.height = "auto";
        answer.removeEventListener("transitionend", onEnd);
      };
      answer.addEventListener("transitionend", onEnd);
    } else {
      answer.style.height = answer.scrollHeight + "px";
      requestAnimationFrame(() => {
        answer.style.height = "0";
      });
    }
  }, [open]);

  return (
    <div className="border-b border-[#2E3237]">
      <button
        className="w-full flex items-center justify-between py-5 text-left gap-4 cursor-pointer"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span
          className="text-[#F2F0E9] font-medium text-base"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {item.question}
        </span>
        <span
          className={`text-[#C16B45] text-xl font-light transition-transform duration-300 flex-shrink-0 ${open ? "rotate-45" : ""}`}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      <div
        ref={answerRef}
        className="overflow-hidden transition-[height] duration-300"
        style={{ height: 0 }}
      >
        <div ref={innerRef} className="pb-5">
          <p
            className="text-[#F2F0E9]/70 text-sm leading-relaxed"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FaqAccordion() {
  return (
    <div className="max-w-2xl mx-auto">
      {FAQS.map((item) => (
        <AccordionItem key={item.id} item={item} />
      ))}
    </div>
  );
}
