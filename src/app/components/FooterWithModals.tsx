"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Modal from "./Modal";

/** Corte de sondagem no rodapé — as camadas desenhadas em linha, mesma
 * assinatura do artefato corte vertical (e do footer da floema.com). */
function StrataDraw() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    svg.querySelectorAll<SVGPathElement>("path").forEach((p) => {
      try {
        const len = Math.ceil(p.getTotalLength());
        p.style.setProperty("--len", String(len));
      } catch {
        /* getTotalLength indisponível — o fallback do CSS assume. */
      }
    });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      svg.classList.add("in");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            svg.classList.add("in");
            io.unobserve(svg);
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(svg);
    const safety = window.setTimeout(() => svg.classList.add("in"), 3000);
    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <svg
      ref={ref}
      className="strata-draw"
      viewBox="0 0 1200 150"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0,26 C180,10 320,42 520,30 C740,17 900,44 1200,24" />
      <path d="M0,58 C220,44 340,74 560,62 C780,50 960,78 1200,56" />
      <path d="M0,90 C200,74 360,106 600,94 C820,82 980,110 1200,88" />
      <path d="M0,118 C240,104 380,132 620,120 C860,108 1000,136 1200,116" />
      <path d="M0,142 C260,132 400,150 660,142 C900,134 1040,152 1200,140" />
    </svg>
  );
}

export default function FooterWithModals() {
  const [openModal, setOpenModal] = useState<"termos" | "privacidade" | null>(null);
  const close = useCallback(() => setOpenModal(null), []);

  return (
    <>
      <footer className="bg-[#1A1D20] border-t border-[#262B2E]">
        <div className="max-w-6xl mx-auto px-6 pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span
                className="w-[26px] h-[26px] min-w-[26px] rounded-full bg-[#C16B45] flex items-center justify-center text-[#F2F0E9] text-[11.5px]"
                style={{ fontFamily: "var(--font-serif)", paddingTop: "0.1em" }}
                aria-hidden="true"
              >
                ME
              </span>
              <span
                className="text-[#F2F0E9] text-[16px] tracking-[0.01em]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Método Estrato
              </span>
            </div>
            <p
              className="text-[#F2F0E9]/60 text-xs"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Sistema de Gestão Inteligente para Cafeterias.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-5">
            {[
              { label: "Termos de uso", action: () => setOpenModal("termos") },
              { label: "Política de privacidade", action: () => setOpenModal("privacidade") },
            ].map(({ label, action }) => (
              <button
                key={label}
                onClick={action}
                className="text-[#F2F0E9]/50 hover:text-[#F2F0E9] text-xs transition-colors cursor-pointer bg-transparent border-0 p-0"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {label}
              </button>
            ))}
            <a
              href="mailto:contato@metodoestrato.com"
              className="text-[#F2F0E9]/50 hover:text-[#F2F0E9] text-xs transition-colors no-underline"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Contato
            </a>
            <a
              href="https://wa.me/5521920235398"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F2F0E9]/50 hover:text-[#F2F0E9] text-xs transition-colors no-underline"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 mt-8">
          <StrataDraw />
        </div>

        <div
          className="border-t border-[#262B2E] py-4 text-center text-[#F2F0E9]/55 text-xs max-w-6xl mx-auto px-6"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          © 2026 Método Estrato — Silverback Media Co. Todos os direitos reservados.
        </div>
      </footer>

      {/* Termos Modal */}
      <Modal
        id="modal-termos"
        title="Termos de Uso"
        isOpen={openModal === "termos"}
        onClose={close}
      >
        <p>Ao criar uma conta e utilizar o Método Estrato, você concorda com os termos descritos neste documento. Leia com atenção.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>1. Sobre o serviço</h2>
        <p>O Método Estrato é um sistema de gestão em camadas desenvolvido pela Silverback Media Co., voltado para cafeterias, docerias, padarias artesanais e negócios de alimentação. O sistema oferece controle operacional, financeiro, análise de resultados e ferramentas de crescimento.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>2. Conta e acesso</h2>
        <p>Você é responsável pela segurança das suas credenciais de acesso. Não compartilhe sua senha. Caso identifique uso não autorizado da sua conta, entre em contato imediatamente pelo e-mail <a href="mailto:contato@metodoestrato.com" className="text-[#C16B45] no-underline hover:underline">contato@metodoestrato.com</a>.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>3. Planos e pagamento</h2>
        <p>O Método Estrato oferece um período de avaliação gratuita de 14 dias. O cartão de crédito é solicitado no momento do cadastro para garantir a continuidade do serviço, mas nenhuma cobrança é feita durante o período gratuito. Você será avisado por e-mail com antecedência antes da primeira cobrança e poderá cancelar a qualquer momento antes dela, sem custo. Caso não haja cancelamento, a assinatura do plano escolhido passa a ser cobrada automaticamente ao fim do período gratuito, pelos valores vigentes exibidos na tela de assinatura no momento da contratação.</p>
        <p className="mt-2">Os pagamentos são processados com segurança pelo Asaas. Não armazenamos dados de cartão de crédito.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>4. Cancelamento</h2>
        <p>Você pode cancelar sua assinatura a qualquer momento diretamente no painel, sem multa ou burocracia. O acesso permanece ativo até o fim do período já pago. Não há reembolso proporcional por dias não utilizados.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>5. Dados e privacidade</h2>
        <p>O tratamento dos seus dados pessoais é regido pela nossa{" "}
          <button
            onClick={() => setOpenModal("privacidade")}
            className="text-[#C16B45] hover:underline cursor-pointer bg-transparent border-0 p-0 inline"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Política de Privacidade
          </button>
          . Não vendemos nem compartilhamos seus dados com terceiros para fins comerciais.
        </p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>6. Limitação de responsabilidade</h2>
        <p>O Método Estrato é uma ferramenta de gestão e não substitui a orientação de um contador ou consultor financeiro. As análises geradas pela Estela (IA) são baseadas nos dados inseridos pelo usuário e têm caráter informativo.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>7. Alterações nestes termos</h2>
        <p>Podemos atualizar estes termos periodicamente. Notificaremos usuários ativos sobre mudanças relevantes por e-mail com pelo menos 15 dias de antecedência.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>8. Contato</h2>
        <p>Dúvidas sobre estes termos? Escreva para <a href="mailto:contato@metodoestrato.com" className="text-[#C16B45] no-underline hover:underline">contato@metodoestrato.com</a>.</p>
      </Modal>

      {/* Privacidade Modal */}
      <Modal
        id="modal-privacidade"
        title="Política de Privacidade"
        isOpen={openModal === "privacidade"}
        onClose={close}
      >
        <p>Esta política descreve como a Silverback Media Co. coleta, usa e protege as informações pessoais dos usuários do Método Estrato, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018).</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>1. Dados que coletamos</h2>
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li><strong>Dados de cadastro:</strong> nome, e-mail e senha.</li>
          <li><strong>Dados fiscais:</strong> CPF ou CNPJ, coletados apenas no momento da contratação de um plano pago, processados pelo Asaas.</li>
          <li><strong>Dados operacionais:</strong> produtos, insumos, fichas técnicas, fechamentos diários e demais informações inseridas por você no sistema.</li>
          <li><strong>Dados de uso:</strong> informações técnicas sobre como você utiliza o sistema (páginas acessadas, horários, dispositivo), usadas para melhorar a experiência.</li>
        </ul>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>2. Como usamos seus dados</h2>
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>Operar e melhorar o serviço.</li>
          <li>Gerar análises e insights da Estela (IA), baseados nos dados que você inseriu.</li>
          <li>Processar pagamentos e emitir cobranças, através do Asaas.</li>
          <li>Enviar comunicações sobre o serviço (insights semanais, laudos mensais, avisos importantes).</li>
        </ul>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>3. Compartilhamento de dados</h2>
        <p>Não vendemos seus dados. Compartilhamos informações apenas com:</p>
        <ul className="list-disc pl-5 mt-2 flex flex-col gap-1">
          <li><strong>Asaas:</strong> processamento de pagamentos.</li>
          <li><strong>Anthropic:</strong> processamento das análises da Estela, sem armazenamento permanente dos seus dados pela Anthropic.</li>
          <li><strong>Resend:</strong> envio de e-mails transacionais.</li>
        </ul>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>4. Armazenamento e segurança</h2>
        <p>Seus dados são armazenados em servidores seguros (Supabase/AWS). Utilizamos criptografia em trânsito (HTTPS) e em repouso. Realizamos backups periódicos para prevenir perda de informações.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>5. Seus direitos (LGPD)</h2>
        <p>Você tem direito a confirmar a existência de tratamento dos seus dados, acessar, corrigir, eliminar ou solicitar a portabilidade dos seus dados. Para exercer qualquer um desses direitos, entre em contato por <a href="mailto:contato@metodoestrato.com" className="text-[#C16B45] no-underline hover:underline">contato@metodoestrato.com</a>.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>6. Cookies</h2>
        <p>Utilizamos cookies essenciais para o funcionamento do sistema (sessão de login). Não utilizamos cookies de rastreamento publicitário.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>7. Retenção de dados</h2>
        <p>Seus dados operacionais são mantidos enquanto sua conta estiver ativa. Após o cancelamento, os dados são retidos por 90 dias e então eliminados, salvo obrigação legal em contrário.</p>
        <h2 className="text-[#F2F0E9] font-semibold mt-5 mb-2" style={{ fontFamily: "var(--font-sans)" }}>8. Contato e DPO</h2>
        <p>Para questões relacionadas à privacidade dos seus dados, entre em contato pelo e-mail <a href="mailto:contato@metodoestrato.com" className="text-[#C16B45] no-underline hover:underline">contato@metodoestrato.com</a>.</p>
      </Modal>
    </>
  );
}
