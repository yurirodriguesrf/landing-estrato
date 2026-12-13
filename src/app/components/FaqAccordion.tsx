"use client";

import { useState } from "react";
import Reveal from "./RevealWrapper";

const FAQS = [
  {
    id: "1",
    question: "Preciso ter experiência em gestão financeira?",
    answer:
      "Não. Na Arquitetura de Lucro, a engenharia técnica fica com a equipe Método Estrato: estruturação das fichas técnicas, apuração do CMV e elaboração do laudo mensal. Você recebe conclusões práticas em linguagem direta — e mantém total autonomia sobre as decisões da sua casa.",
  },
  {
    id: "2",
    question: "Já uso uma planilha própria de DRE. Por que contratar?",
    answer:
      "Porque a planilha mostra o saldo que sobrou, mas não revela onde a margem vazou no meio do caminho. Sem o custo técnico real de cada receita da Curva A (Camada 01) cruzado ao fechamento diário (Camada 02), o DRE continua sendo retrovisor. Nossa equipe identifica exatamente qual produto sustenta o caixa e qual está corroendo o lucro.",
  },
  {
    id: "3",
    question: "Funciona para operação pequena ou com cardápio enxuto?",
    answer:
      "Especialmente para operações enxutas. Quando o volume é concentrado, cada ponto percentual de desvio em leite, café, manteiga ou chocolate pesa imediatamente no caixa. Como a proposta é dimensionada sob medida para o tamanho do seu cardápio, o serviço se adapta à realidade da sua operação.",
  },
  {
    id: "4",
    question: "O que é a Estela e qual a diferença dela para um chatbot?",
    answer:
      "A Estela é a analista de inteligência artificial dedicada do Método Estrato. Você não precisa conversar com ela nem saber criar prompts: ela roda nos bastidores junto com a nossa equipe, cruzando variações de insumos, fichas técnicas e fechamentos para gerar alertas semanais por e-mail e o laudo executivo mensal.",
  },
  {
    id: "5",
    question: "Não tenho cafeteria — funciona para confeitaria, padaria ou brunch?",
    answer:
      "Sim. Se a sua casa vive de produção autoral com ficha técnica — confeitaria, doceria artesanal, padaria de fermentação natural, bistrô ou casa de brunch — a arquitetura em quatro camadas funciona integralmente, incluindo sub-receitas encadeadas, perda de cocção e quebra de vitrine.",
  },
  {
    id: "6",
    question: "Minhas receitas e meus dados financeiros ficam protegidos?",
    answer:
      "Sim. Suas receitas, fichas técnicas e números operacionais são tratados sob estrito sigilo contratual, com criptografia em trânsito e em repouso em conformidade com a LGPD. Nunca comercializamos nem compartilhamos dados estratégicos da sua casa com outras operações.",
  },
  {
    id: "7",
    question: "Como funcionam a proposta, o contrato e os pagamentos?",
    answer:
      "Tudo começa no diagnóstico pelo WhatsApp. A partir dele, enviamos uma proposta sob medida registrada em contrato (não existe preço único de tabela, pois o escopo depende do porte da operação e do número de produtos). A gestão das mensalidades recorrentes é processada com segurança pelo Asaas, com pagamento via PIX ou cartão de crédito.",
  },
  {
    id: "8",
    question: "O que fica sob a minha responsabilidade no dia a dia?",
    answer:
      "Na rotina diária, apenas lançar o fechamento do caixa (faturamento do dia e meios de pagamento), o que leva cerca de 3 minutos. Na largada do projeto, nossa equipe coleta com você as receitas e notas dos produtos líderes para montar as fichas técnicas; dali em diante, a vigilância de CMV e os laudos ficam conosco.",
  },
];

export default function FaqAccordion() {
  const [aberto, setAberto] = useState<string | null>("1");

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
            <p className="eyebrow text-accent mb-4">08 · Esclarecimentos</p>
            <h2 id="faq-titulo" className="h2 text-ink mb-5">
              Perguntas frequentes.
            </h2>
            <p className="text-ink-muted text-[0.95rem] leading-relaxed m-0">
              Restou alguma dúvida específica sobre a sua operação? Escreva diretamente para{" "}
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
            {FAQS.map(({ id, question, answer }) => {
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
                          0{id}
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
