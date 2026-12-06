import Reveal from "./RevealWrapper";

const FAQS = [
  {
    id: "1",
    question: "Preciso ter experiência em gestão financeira?",
    answer:
      "Não. Na Controladoria de Margem, a parte técnica fica com a equipe Método Estrato: fichas técnicas, cálculo do CMV e o laudo mensal. Você recebe as conclusões em linguagem clara, sem jargão — e continua tomando as decisões do seu negócio.",
  },
  {
    id: "2",
    question: "Já uso uma planilha própria de DRE. Por que contratar?",
    answer:
      "Porque a planilha mostra o resultado, mas não explica de onde ele vem. Sem o custo real de cada produto (Camada 01) e sem o fechamento diário (Camada 02), o resultado continua sendo uma estimativa. A equipe parte das fichas técnicas para mostrar quais produtos sustentam a sua margem e quais estão corroendo — e diz o que ajustar.",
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
    question: "Como funciona a contratação?",
    answer:
      "Começa com um diagnóstico pelo WhatsApp. Depois dele, a equipe envia uma proposta com valor e condições, que ficam registrados em contrato. Não existe preço de tabela: o valor depende do tamanho da operação e do número de produtos.",
  },
  {
    id: "8",
    question: "O que fica sob a minha responsabilidade?",
    answer:
      "No dia a dia, só o fechamento do caixa: faturamento e formas de pagamento, em cerca de 3 minutos. No começo, a equipe vai pedir as informações dos seus produtos para montar as fichas técnicas. Depois disso, o acompanhamento do CMV e o laudo mensal ficam com a equipe Método Estrato.",
  },
];

export default function FaqAccordion() {
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="bg-paper hairline-top">
      <Reveal className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <p className="eyebrow text-ink-muted mb-4">Perguntas</p>
        <h2 id="faq-titulo" className="text-ink mb-4">
          Dúvidas <em>frequentes.</em>
        </h2>
        <p className="text-ink-muted mb-10">
          Se a sua não estiver aqui, escreva para{" "}
          <a href="mailto:contato@metodoestrato.com" className="link-quiet underline">
            contato@metodoestrato.com
          </a>
          .
        </p>
        <div className="hairline-top">
          {FAQS.map(({ id, question, answer }) => (
            <details key={id} className="faq-item hairline-bottom">
              <summary className="flex items-center justify-between gap-6 py-4 text-ink font-medium">
                <span>{question}</span>
                <span className="faq-icon text-terracota" aria-hidden="true" />
              </summary>
              <p className="pb-5 pr-10 text-ink-muted">{answer}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
