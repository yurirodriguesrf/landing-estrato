// Contato comercial — Arquitetura de Lucro.
// A venda acontece fora do site: diagnóstico pelo WhatsApp, proposta e contrato.
const MENSAGEM_DIAGNOSTICO =
  "Olá! Quero agendar um diagnóstico de Arquitetura de Lucro para o meu negócio.";

export const WHATSAPP_DIAGNOSTICO_URL = `https://wa.me/5521920235398?text=${encodeURIComponent(MENSAGEM_DIAGNOSTICO)}`;

// Clientes que já têm acesso entram pelo app.
export const APP_ENTRAR_URL = "https://metodoestrato.com/entrar";

// Plataforma no modo "faça você mesmo" (assinatura no app continua existindo).
export const APP_CRIAR_CONTA_URL = "https://metodoestrato.com/criar-conta";

declare global {
  interface Window {
    fbq?: (
      command: string,
      eventName: string,
      params?: Record<string, string>
    ) => void;
  }
}

export function trackWhatsAppClick(origem: string) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "Contact", {
      content_name: "Diagnostico Arquitetura de Lucro",
      content_category: origem,
    });
  }
}
