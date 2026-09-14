"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    id: "1",
    question: "Preciso ter experiência em gestão financeira para usar?",
    answer:
      "Não. O Método Estrato foi desenhado para donos de cafeteria que não são financistas. O sistema guia você camada por camada, com linguagem clara e sem jargão. A Estela traduz os números em recomendações práticas — você toma a decisão, ela prepara o caminho.",
  },
  {
    id: "2",
    question: "Já uso uma planilha própria de DRE — preciso mesmo passar pelas primeiras camadas?",
    answer:
      "Dá pra pular direto pro dashboard de resultado, mas ele vai repetir os mesmos números que já estão na sua planilha. O que muda é a origem do dado: sem o custo real de cada produto (Camada 01) e sem o fechamento diário (Camada 02) alimentando o sistema, o resultado continua sendo uma estimativa — só que agora bonita. As camadas existem justamente pra parar de estimar.",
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
  {
    id: "8",
    question: "Preciso colocar o cartão de crédito para testar?",
    answer:
      "Sim, pedimos o cartão no cadastro para garantir que sua conta continue ativa sem interrupção. Mas você não paga nada nos 14 dias de teste, e avisamos por e-mail antes de qualquer cobrança — com tempo de sobra para cancelar, se for o caso, sem multa e sem burocracia.",
  },
];

export default function FaqAccordion() {
  return (
    <Accordion type="single" collapsible className="max-w-2xl mx-auto w-full">
      {FAQS.map(({ id, question, answer }) => (
        <AccordionItem key={id} value={id}>
          <AccordionTrigger
            className="text-base"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {question}
          </AccordionTrigger>
          <AccordionContent style={{ fontFamily: "var(--font-sans)" }}>
            {answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
