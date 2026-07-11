"use client";

import { useState } from "react";

function Modal({
  id,
  title,
  eyebrow,
  date,
  children,
  onClose,
}: {
  id: string;
  title: string;
  eyebrow: string;
  date: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative bg-[#272A2E] border border-[#2E3237] rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col">
        <div className="p-6 border-b border-[#2E3237]">
          <button
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-[#8B8A85] hover:text-[#F2F0E9] text-xl"
            onClick={onClose}
            aria-label="Fechar"
          >
            ×
          </button>
          <div className="font-mono text-[#C16B45] text-[10px] tracking-widest uppercase mb-2">{eyebrow}</div>
          <h2 id={`${id}-title`} className="font-serif text-2xl text-[#F2F0E9]">{title}</h2>
          <p className="text-[#8B8A85] text-xs mt-1">{date}</p>
        </div>
        <div className="overflow-y-auto p-6 prose prose-sm prose-invert max-w-none text-[#8B8A85] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const [modal, setModal] = useState<"termos" | "privacidade" | null>(null);

  return (
    <>
      <footer className="border-t border-[#2E3237] bg-[#1F2124]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <a href="#" className="flex items-center gap-2 no-underline mb-2" aria-label="Método Estrato">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-[#C16B45] text-white text-xs font-bold font-mono">ME</span>
              <span className="text-[#F2F0E9] font-semibold text-sm">Método Estrato</span>
            </a>
            <p className="text-[#8B8A85] text-xs">Feito no Brasil, para quem vive de balcão.</p>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-[#8B8A85]">
            <button onClick={() => setModal("termos")} className="hover:text-[#F2F0E9] transition-colors">
              Termos de uso
            </button>
            <button onClick={() => setModal("privacidade")} className="hover:text-[#F2F0E9] transition-colors">
              Política de privacidade
            </button>
            <a href="mailto:contato@metodoestrato.com" className="hover:text-[#F2F0E9] transition-colors">
              Contato
            </a>
            <a href="https://wa.me/5521920235398" target="_blank" rel="noopener" className="hover:text-[#F2F0E9] transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="border-t border-[#2E3237] py-4 text-center text-[#8B8A85] text-xs">
          © 2026 Método Estrato — Silverback Media Co. Todos os direitos reservados.
        </div>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-[#2E3237] bg-[#272A2E] px-4 py-3 flex items-center justify-between">
        <div className="text-xs text-[#8B8A85] leading-tight">
          14 dias grátis<br />
          <span className="text-[#F2F0E9]">Sem cartão de crédito</span>
        </div>
        <a
          href="https://metodoestrato.com/criar-conta"
          className="px-5 py-2.5 rounded bg-[#C16B45] hover:bg-[#A85A37] text-white text-sm font-medium transition-colors"
        >
          Começar →
        </a>
      </div>

      {/* WhatsApp Float */}
      <a
        href="https://wa.me/5521920235398?text=Ol%C3%A1%21%20Tenho%20interesse%20no%20M%C3%A9todo%20Estrato."
        className="fixed bottom-20 md:bottom-6 right-4 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-sm font-medium shadow-lg hover:bg-[#1fbe5c] transition-colors"
        target="_blank"
        rel="noopener"
        aria-label="Falar com a equipe pelo WhatsApp"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span>Falar com a equipe</span>
      </a>

      {/* Modals */}
      {modal === "termos" && (
        <Modal
          id="termos"
          title="Termos de Uso"
          eyebrow="Documento legal"
          date="Última atualização: julho de 2026"
          onClose={() => setModal(null)}
        >
          <p>Ao criar uma conta e utilizar o Método Estrato, você concorda com os termos descritos neste documento. Leia com atenção.</p>
          <h3>1. Sobre o serviço</h3>
          <p>O Método Estrato é um sistema de gestão em camadas desenvolvido pela Silverback Media Co., voltado para cafeterias, docerias, padarias artesanais e negócios de alimentação.</p>
          <h3>2. Conta e acesso</h3>
          <p>Você é responsável pela segurança das suas credenciais de acesso. Não compartilhe sua senha. Caso identifique uso não autorizado da sua conta, entre em contato pelo e-mail <a href="mailto:contato@metodoestrato.com" className="text-[#C16B45]">contato@metodoestrato.com</a>.</p>
          <h3>3. Planos e pagamento</h3>
          <p>O Método Estrato oferece um período de avaliação gratuita de 14 dias, sem necessidade de cartão de crédito. Os pagamentos são processados com segurança pelo Asaas.</p>
          <h3>4. Cancelamento</h3>
          <p>Você pode cancelar sua assinatura a qualquer momento diretamente no painel, sem multa ou burocracia. O acesso permanece ativo até o fim do período já pago.</p>
          <h3>5. Dados e privacidade</h3>
          <p>O tratamento dos seus dados pessoais é regido pela nossa <button onClick={() => setModal("privacidade")} className="text-[#C16B45] underline">Política de Privacidade</button>.</p>
          <h3>6. Limitação de responsabilidade</h3>
          <p>O Método Estrato é uma ferramenta de gestão e não substitui a orientação de um contador ou consultor financeiro.</p>
          <h3>7. Alterações nestes termos</h3>
          <p>Podemos atualizar estes termos periodicamente. Notificaremos usuários ativos sobre mudanças relevantes por e-mail com pelo menos 15 dias de antecedência.</p>
          <h3>8. Contato</h3>
          <p>Dúvidas? Escreva para <a href="mailto:contato@metodoestrato.com" className="text-[#C16B45]">contato@metodoestrato.com</a>.</p>
        </Modal>
      )}

      {modal === "privacidade" && (
        <Modal
          id="privacidade"
          title="Política de Privacidade"
          eyebrow="Documento legal"
          date="Última atualização: julho de 2026"
          onClose={() => setModal(null)}
        >
          <p>Esta política descreve como a Silverback Media Co. coleta, usa e protege as informações pessoais dos usuários do Método Estrato, em conformidade com a LGPD — Lei 13.709/2018.</p>
          <h3>1. Dados que coletamos</h3>
          <ul>
            <li><strong>Dados de cadastro:</strong> nome, e-mail e senha.</li>
            <li><strong>Dados fiscais:</strong> CPF ou CNPJ, coletados apenas no momento da contratação de um plano pago, processados pelo Asaas.</li>
            <li><strong>Dados operacionais:</strong> produtos, insumos, fichas técnicas, fechamentos diários e demais informações inseridas por você no sistema.</li>
            <li><strong>Dados de uso:</strong> informações técnicas sobre como você utiliza o sistema, usadas para melhorar a experiência.</li>
          </ul>
          <h3>2. Como usamos seus dados</h3>
          <ul>
            <li>Operar e melhorar o serviço.</li>
            <li>Gerar análises e insights da Estela (IA), baseados nos dados que você inseriu.</li>
            <li>Processar pagamentos e emitir cobranças, através do Asaas.</li>
            <li>Enviar comunicações sobre o serviço (insights semanais, laudos mensais, avisos importantes).</li>
          </ul>
          <h3>3. Compartilhamento de dados</h3>
          <p>Não vendemos seus dados. Compartilhamos informações apenas com: Asaas (pagamentos), Anthropic (processamento das análises da Estela) e Resend (e-mails transacionais).</p>
          <h3>4. Armazenamento e segurança</h3>
          <p>Seus dados são armazenados em servidores seguros (Supabase/AWS). Utilizamos criptografia em trânsito (HTTPS) e em repouso.</p>
          <h3>5. Seus direitos (LGPD)</h3>
          <p>Você tem direito a confirmar, acessar, corrigir, eliminar ou solicitar a portabilidade dos seus dados. Contato: <a href="mailto:contato@metodoestrato.com" className="text-[#C16B45]">contato@metodoestrato.com</a>.</p>
          <h3>6. Cookies</h3>
          <p>Utilizamos cookies essenciais para o funcionamento do sistema. Não utilizamos cookies de rastreamento publicitário.</p>
          <h3>7. Retenção de dados</h3>
          <p>Seus dados operacionais são mantidos enquanto sua conta estiver ativa. Após o cancelamento, os dados são retidos por 90 dias e então eliminados.</p>
        </Modal>
      )}
    </>
  );
}
