"use client";

import { useState, useCallback } from "react";
import Modal from "./Modal";
import { EstratoMark } from "./BrandMarks";
import { WHATSAPP_RAIO_X_URL, trackRaioXLead } from "./contato";

export default function FooterWithModals() {
  const [openModal, setOpenModal] = useState<"termos" | "privacidade" | null>(
    null
  );
  const close = useCallback(() => setOpenModal(null), []);

  return (
    <>
      <footer
        data-theme="dark"
        className="bg-obsidian text-on-dark on-dark border-t border-hairline-dark"
      >
        <div className="arch-shell py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="flex items-start gap-4">
            <EstratoMark size={34} />
            <div>
              <p className="font-serif text-xl leading-tight mb-1">
                Método Estrato
              </p>
              <p className="text-sm text-on-dark-muted m-0">
                Inteligência de Gestão para cafeterias, bistrôs, padarias artesanais e confeitarias.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 w-full justify-items-start gap-x-7 gap-y-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
            {[
              { label: "Termos de uso", action: () => setOpenModal("termos") },
              {
                label: "Política de privacidade",
                action: () => setOpenModal("privacidade"),
              },
            ].map(({ label, action }) => (
              <button
                key={label}
                type="button"
                onClick={action}
                className="min-h-[48px] text-sm text-on-dark-muted hover:text-on-dark transition-colors cursor-pointer bg-transparent border-0 p-0 underline underline-offset-4"
              >
                {label}
              </button>
            ))}
            <a
              href="mailto:contato@metodoestrato.com"
              className="inline-flex items-center min-h-[48px] text-sm text-on-dark-muted hover:text-on-dark transition-colors underline underline-offset-4"
            >
              Contato
            </a>
            <a
              href={WHATSAPP_RAIO_X_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackRaioXLead("footer")}
              className="inline-flex items-center min-h-[48px] text-sm text-on-dark-muted hover:text-on-dark transition-colors underline underline-offset-4"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="hairline-top">
          <div className="arch-shell py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-on-dark-muted">
            <span>
              © 2026 Método Estrato — Silverback Media Co. Todos os direitos reservados.
            </span>
          </div>
        </div>
      </footer>

      {/* Termos de Uso */}
      <Modal
        id="modal-termos"
        title="Termos de Uso"
        isOpen={openModal === "termos"}
        onClose={close}
      >
        <p>
          Estes Termos de Uso regulam o acesso a{" "}
          <strong>assine.metodoestrato.com</strong> e descrevem as condições gerais do serviço mensal de acompanhamento de margem para cafeterias, bistrôs, padarias artesanais e confeitarias prestado pelo{" "}
          <strong>Método Estrato</strong> (Silverback Media Co.).
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          1. Natureza do serviço
        </h2>
        <p>
          O Método Estrato é um serviço mensal de acompanhamento de margem para estabelecimentos com loja física, oferecido em dois planos: Prime (custo e margem de cada item, estoque, perdas e 3 ajustes por mês) e Platinum (tudo do Prime, mais resultado do mês, metas e plano de ação).
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          2. Raio-X de Margem e contratação
        </h2>
        <p>
          A etapa inicial consiste no Raio-X de Margem gratuito de 20 minutos sobre 3 itens do cardápio. A contratação ocorre mediante formalização contratual. A mensalidade é paga antes, a operação começa com o pagamento confirmado e não há taxa de implantação.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          3. Pagamentos (Asaas)
        </h2>
        <p>
          Os pagamentos previstos em contrato são processados por meio da instituição de pagamento homologada{" "}
          <strong>Asaas</strong>, nas modalidades <strong>PIX ou cartão de crédito</strong>. O Método Estrato não armazena números completos nem códigos de segurança de cartões em servidores próprios.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          4. Confidencialidade
        </h2>
        <p>
          Todas as receitas, fichas técnicas, notas de compra, contagens de estoque e relatórios de venda enviados pelo estabelecimento contratante são tratados sob sigilo comercial. Dúvidas podem ser enviadas a{" "}
          <a
            href="mailto:contato@metodoestrato.com"
            className="text-accent-dark no-underline hover:underline"
          >
            contato@metodoestrato.com
          </a>
          .
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          5. Escopo e responsabilidades
        </h2>
        <p>
          O serviço não inclui pagamento de contas, movimentação bancária, emissão de notas ou contabilidade fiscal. A decisão e a execução dos ajustes recomendados cabem exclusivamente à administração do estabelecimento contratante. Não há fidelidade nem multa: o cancelamento é feito pelo botão no sistema, não gera novas cobranças e o acesso segue até o fim do mês já pago. Os dados ficam guardados por 30 dias após o fim do acesso.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          6. Privacidade
        </h2>
        <p>
          O tratamento de dados pessoais segue a nossa{" "}
          <button
            type="button"
            onClick={() => setOpenModal("privacidade")}
            className="text-accent-dark hover:underline cursor-pointer bg-transparent border-0 p-0 inline"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Política de Privacidade
          </button>
          .
        </p>
      </Modal>

      {/* Política de Privacidade */}
      <Modal
        id="modal-privacidade"
        title="Política de Privacidade"
        isOpen={openModal === "privacidade"}
        onClose={close}
      >
        <p>
          Esta Política descreve como a Silverback Media Co. (&ldquo;Método Estrato&rdquo;) coleta, utiliza e protege dados pessoais e informações comerciais, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          1. Dados coletados
        </h2>
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>
            <strong>Navegação nesta página:</strong> eventos técnicos de visita e clique nos botões de agendamento do Raio-X para mensuração de anúncios.
          </li>
          <li>
            <strong>Pré-análise e atendimento (formulário e WhatsApp):</strong> nome, estabelecimento, cidade, faixa de faturamento e informações dos 3 itens do cardápio informadas voluntariamente pelo responsável.
          </li>
          <li>
            <strong>Execução contratual:</strong> dados cadastrais e fiscais (CPF/CNPJ) para emissão contratual e cobrança via Asaas, além das notas de compra enviadas toda semana, da contagem do estoque principal e dos relatórios de venda enviados todo mês e, no plano Platinum, das despesas do mês.
          </li>
        </ul>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          2. Finalidades do tratamento
        </h2>
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>Realizar o Raio-X de Margem gratuito sobre 3 itens do cardápio.</li>
          <li>Executar o acompanhamento mensal de custos, lucro por item e recomendações de ajuste.</li>
          <li>Gerenciar cobranças contratuais via PIX ou cartão de crédito.</li>
          <li>Mensurar a eficácia de campanhas institucionais de divulgação.</li>
        </ul>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          3. Operadores homologados
        </h2>
        <p>Não vendemos dados pessoais nem informações comerciais. Compartilhamos apenas o estritamente necessário com:</p>
        <ul className="list-disc pl-5 mt-2 flex flex-col gap-1">
          <li>
            <strong>Asaas Gestão Financeira Instituição de Pagamento S.A.:</strong> processamento de cobranças contratuais via PIX e cartão de crédito.
          </li>
          <li>
            <strong>Meta Platforms, Inc. (Meta Pixel):</strong> mensuração agregada de visualizações de página (<code>PageView</code>) e solicitações de Raio-X (<code>Lead</code>) nesta página institucional. O Meta Pixel registra apenas eventos da página, sem dados financeiros.
          </li>
          <li>
            <strong>WhatsApp (Meta):</strong> canal escolhido pelo cliente para o envio de notas fiscais e relatórios. Esse envio é separado do Meta Pixel.
          </li>
          <li>
            <strong>Infraestrutura em nuvem e inteligência analítica interna (Supabase/AWS/Anthropic/Resend):</strong> processamento seguro do trabalho interno da equipe, sem uso para treinamento público.
          </li>
        </ul>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          4. Direitos do titular (LGPD) e contato
        </h2>
        <p>
          Você pode solicitar confirmação de tratamento, acesso, correção ou eliminação de dados pessoais a qualquer momento pelo e-mail{" "}
          <a
            href="mailto:contato@metodoestrato.com"
            className="text-accent-dark no-underline hover:underline"
          >
            contato@metodoestrato.com
          </a>
          .
        </p>
      </Modal>
    </>
  );
}
