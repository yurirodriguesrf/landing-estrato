"use client";

import { useState, useCallback } from "react";
import Modal from "./Modal";
import { EstratoMark } from "./BrandMarks";
import {
  APP_ENTRAR_URL,
  WHATSAPP_DIAGNOSTICO_URL,
  trackWhatsAppClick,
} from "./contato";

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
                Arquitetura de Lucro para cafeterias, confeitarias e padarias artesanais.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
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
              href={APP_ENTRAR_URL}
              className="inline-flex items-center min-h-[48px] text-sm text-on-dark-muted hover:text-on-dark transition-colors underline underline-offset-4"
            >
              Área do cliente
            </a>
            <a
              href="mailto:contato@metodoestrato.com"
              className="inline-flex items-center min-h-[48px] text-sm text-on-dark-muted hover:text-on-dark transition-colors underline underline-offset-4"
            >
              Contato
            </a>
            <a
              href={WHATSAPP_DIAGNOSTICO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("footer")}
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
            <span className="font-mono text-[10.5px] uppercase tracking-[0.08em]">
              DIREÇÃO: YURI RODRIGUES · BRASIL
            </span>
          </div>
        </div>
      </footer>

      {/* Termos de Uso — Atualizados para Arquitetura de Lucro + Asaas (PIX/Cartão) */}
      <Modal
        id="modal-termos"
        title="Termos de Uso"
        isOpen={openModal === "termos"}
        onClose={close}
      >
        <p>
          Estes Termos de Uso regulam o acesso institucional a{" "}
          <strong>assine.metodoestrato.com</strong> e estabelecem as diretrizes gerais do serviço de{" "}
          <strong>Arquitetura de Lucro — Método Estrato</strong>, operado pela Silverback Media Co.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          1. Natureza do serviço
        </h2>
        <p>
          A Arquitetura de Lucro é um serviço continuado de estruturação operacional, engenharia de fichas técnicas da Curva A, monitoramento de CMV e orientação mensal assistida pela inteligência analítica Estela, apoiado pela infraestrutura tecnológica do Método Estrato.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          2. Diagnóstico, proposta e contratação
        </h2>
        <p>
          Esta página institucional não realiza cobrança automática nem oferta período de teste gratuito para o serviço acompanhado. A contratação ocorre mediante diagnóstico prévio via WhatsApp, apresentação de proposta comercial sob medida e assinatura de contrato específico detalhando escopo, prazos, responsabilidades e valores. Para usuários que optarem pela modalidade autônoma (self-service) em{" "}
          <span className="text-on-dark">metodoestrato.com</span>, aplicam-se as condições exibidas no fluxo próprio da plataforma.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          3. Pagamentos recorrentes (Asaas)
        </h2>
        <p>
          As mensalidades recorrentes previstas em contrato são gerenciadas e processadas por meio da instituição de pagamento homologada{" "}
          <strong>Asaas</strong>, exclusivamente nas modalidades <strong>PIX ou cartão de crédito</strong>, conforme opção definida na formalização contratual. O Método Estrato não armazena números completos nem códigos de segurança de cartões de crédito em servidores próprios.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          4. Confidencialidade e acesso
        </h2>
        <p>
          Todas as receitas, fichas técnicas, listas de fornecedores e informações financeiras compartilhadas pelo contratante são tratadas sob sigilo comercial. As credenciais individuais de acesso ao ambiente do cliente são pessoais e intransferíveis; qualquer suspeita de acesso indevido deve ser comunicada imediatamente a{" "}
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
          5. Vigência e rescisão
        </h2>
        <p>
          As condições de vigência, aviso prévio, adimplência e encerramento contratual seguem o instrumento firmado entre as partes no momento da contratação sob medida.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          6. Limitação de escopo técnico
        </h2>
        <p>
          O Método Estrato atua na controladoria gerencial de margem e engenharia de cardápio, não substituindo a escrituração contábil, fiscal ou jurídica obrigatória prestada por contador habilitado. As análises geradas pela Estela e pela equipe dependem da veracidade dos fechamentos diários e documentos fiscais fornecidos pela operação contratante.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          7. Privacidade e contato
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
          . Dúvidas podem ser encaminhadas para{" "}
          <a
            href="mailto:contato@metodoestrato.com"
            className="text-accent-dark no-underline hover:underline"
          >
            contato@metodoestrato.com
          </a>
          .
        </p>
      </Modal>

      {/* Política de Privacidade — Conformidade LGPD real (Meta Pixel + Asaas + Anthropic + Resend) */}
      <Modal
        id="modal-privacidade"
        title="Política de Privacidade"
        isOpen={openModal === "privacidade"}
        onClose={close}
      >
        <p>
          Esta Política descreve como a Silverback Media Co. (&ldquo;Método Estrato&rdquo;) coleta, utiliza e protege dados pessoais e informações operacionais, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          1. Dados coletados
        </h2>
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>
            <strong>Navegação nesta página institucional:</strong> eventos técnicos de visita e clique nos botões de atendimento para mensuração de campanhas (como endereço IP, navegador, página visualizada e clique de contato).
          </li>
          <li>
            <strong>Atendimento comercial (WhatsApp/e-mail):</strong> nome, telefone, nome do estabelecimento e informações voluntariamente informadas durante o diagnóstico.
          </li>
          <li>
            <strong>Execução contratual e faturamento:</strong> dados cadastrais e fiscais (CPF/CNPJ) necessários à emissão do contrato e gestão de cobranças recorrentes via PIX ou cartão pelo Asaas, além dos dados operacionais (insumos, fichas técnicas e fechamentos diários) na plataforma.
          </li>
        </ul>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          2. Finalidades do tratamento
        </h2>
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>Realizar o diagnóstico comercial e elaborar propostas sob medida.</li>
          <li>Executar o acompanhamento de CMV, fichas técnicas, alertas semanais e laudos mensais da Estela.</li>
          <li>Gerenciar pagamentos recorrentes e controle de adimplência contratual.</li>
          <li>Mensurar a eficácia de anúncios institucionais divulgados pela marca.</li>
        </ul>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          3. Operadores e compartilhamento controlado
        </h2>
        <p>Não comercializamos dados pessoais nem receitas de clientes. Compartilhamos apenas o estritamente necessário com operadores homologados:</p>
        <ul className="list-disc pl-5 mt-2 flex flex-col gap-1">
          <li>
            <strong>Asaas Gestão Financeira Instituição de Pagamento S.A.:</strong> processamento seguro de cobranças recorrentes via PIX e cartão de crédito e verificação de adimplência.
          </li>
          <li>
            <strong>Meta Platforms, Inc. (Meta Pixel):</strong> mensuração agregada de tráfego e eventos de clique comercial nesta landing page (nenhum dado financeiro ou ficha técnica do cliente é enviado à Meta).
          </li>
          <li>
            <strong>Anthropic:</strong> processamento analítico das leituras da Estela na operação contratada, sem uso para treinamento público de modelos.
          </li>
          <li>
            <strong>Resend &amp; infraestrutura em nuvem (Supabase/AWS):</strong> envio de alertas/laudos transacionais e armazenamento criptografado.
          </li>
        </ul>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          4. Cookies e tecnologias de mensuração
        </h2>
        <p>
          Nesta página institucional utilizamos o Meta Pixel para registrar visualizações de página (<code>PageView</code>) e cliques de início de atendimento (<code>Contact</code>), com base no legítimo interesse de mensuração publicitária. Você pode bloquear cookies e rastreadores a qualquer momento nas configurações do seu navegador ou nas preferências de anúncios da sua conta Meta. Na plataforma operacional autenticada, utilizamos apenas cookies estritamente essenciais de sessão.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          5. Segurança e retenção
        </h2>
        <p>
          Adotamos criptografia em trânsito (HTTPS/TLS) e em repouso, controle estrito de acesso e backups regulares. Os dados operacionais permanecem armazenados durante a vigência contratual e por até 90 dias após o encerramento para exportação pelo cliente, salvo obrigações legais ou fiscais de guarda.
        </p>

        <h2
          className="text-on-dark font-semibold mt-5 mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          6. Direitos do titular (LGPD) e contato
        </h2>
        <p>
          Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade ou eliminação de dados pessoais a qualquer momento pelo e-mail{" "}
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
