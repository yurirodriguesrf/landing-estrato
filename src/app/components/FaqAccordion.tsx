"use client";

import { useState } from "react";
import Reveal from "./RevealWrapper";

const FAQS = [
  {
    id: "valor",
    question: "Quanto custa?",
    answer:
      "Os planos começam a partir de R$ 1.497,00 por mês, sem taxa de implantação.",
  },
  {
    id: "1",
    question: "Por que não jogar o relatório do sistema no ChatGPT?",
    answer:
      "A IA responde sobre os números que você der. O trabalho está em ter os números certos todo mês: custo atualizado de cada item, perdas e estoque. É isso que a gente faz por você.",
  },
  {
    id: "2",
    question: "Preciso trocar o sistema da minha loja?",
    answer:
      "Não. Usamos os relatórios de venda que o seu sistema já gera.",
  },
  {
    id: "3",
    question: "Meu contador já manda o DRE. Qual a diferença?",
    answer:
      "O contador cuida dos impostos e do DRE fiscal. A gente olha o lucro de cada item e o que ajustar, com o fechamento até o dia 5.",
  },
  {
    id: "4",
    question: "Quanto tempo da minha semana isso ocupa?",
    answer:
      "Você envia notas e vendas, conta o estoque principal e participa de 1 reunião por mês (2 no Platinum). No início há também o envio de cardápio e receitas.",
  },
  {
    id: "5",
    question: "Vocês garantem aumento de lucro?",
    answer:
      "Não. Você recebe os números e os ajustes em ordem de prioridade. A decisão e a execução são suas.",
  },
  {
    id: "6",
    question: "Tem período de teste?",
    answer:
      "Não. A porta de entrada é o Raio-X gratuito: 20 minutos com 3 itens do seu cardápio, antes de qualquer contratação.",
  },
  {
    id: "7",
    question: "Vocês pagam minhas contas ou acessam minha conta bancária?",
    answer:
      "Não. O serviço é sobre custo, preço e lucro de cada item. Pagamentos e contabilidade continuam com você e com o seu contador.",
  },
]
  .concat([
    {
      id: "8",
      question: "Qual a diferença entre Prime e Platinum?",
      answer:
        "O Prime cuida do item: preço, receita, compra e perda, com 3 ajustes por mês. O Platinum acrescenta o dinheiro da loja: resultado do mês, custos de mercadoria e equipe, teto de compras, margem por canal, metas e um plano de ação revisto a cada 15 dias.",
    },
    {
      id: "9",
      question: "Tem limite de itens?",
      answer:
        "Não. Começamos pelos que mais vendem, e o restante entra em até 90 dias, contados do envio das informações.",
    },
    {
      id: "10",
      question: "Quando pago e quando começa?",
      answer: "Você paga o mês antes. Com o pagamento confirmado, começamos.",
    },
    {
      id: "11",
      question: "Como cancelo?",
      answer:
        "Pelo botão no sistema, sem multa. Não há novas cobranças, e o mês pago segue até o fim.",
    },
  ]);

const ORDEM = ["8", "valor", "9", "10", "11", "4", "5", "6", "1", "2", "3", "7"];

export default function FaqAccordion() {
  const [aberto, setAberto] = useState<string | null>("8");

  return (
    <section
      id="faq"
      data-layer="DÚVIDAS"
      aria-labelledby="faq-titulo"
      className="bg-paper hairline-top"
    >
      <div className="arch-shell py-24 md:py-[136px]">
        <Reveal className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="eyebrow text-accent mb-4">Dúvidas</p>
            <h2 id="faq-titulo" className="h2 text-ink mb-5">
              Perguntas frequentes
            </h2>
            <p className="text-ink-muted text-[0.95rem] leading-relaxed m-0">
              Se precisar falar direto por e-mail, escreva para{" "}
              <a
                href="mailto:contato@metodoestrato.com"
                className="link-quiet underline text-ink"
              >
                contato@metodoestrato.com
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-8 hairline-top">
            {ORDEM.map((id, posicao) => {
              const { question, answer } = FAQS.find((f) => f.id === id)!;
              const open = aberto === id;
              return (
                <div key={id} className="hairline-bottom">
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={`faq-btn-${id}`}
                      aria-expanded={open}
                      aria-controls={`faq-painel-${id}`}
                      onClick={() => setAberto(open ? null : id)}
                      className="w-full min-h-[62px] py-4 flex items-center justify-between gap-6 text-left bg-transparent border-0 cursor-pointer font-sans text-base font-medium text-ink hover:text-accent transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-accent tnum">
                          {String(posicao + 1).padStart(2, "0")}
                        </span>
                        <span>{question}</span>
                      </span>
                      <span className="faq-icon text-accent" aria-hidden="true" />
                    </button>
                  </h3>

                  <div
                    id={`faq-painel-${id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${id}`}
                    data-open={open}
                    className="accordion-grid"
                  >
                    <div className="accordion-inner">
                      <p className="pb-6 pl-8 pr-6 m-0 text-ink-muted text-[0.95rem] leading-relaxed">
                        {answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
