// Contato comercial — Acompanhamento de lucro para cafeterias (Raio-X de Margem).
export const WHATSAPP_NUMBER = "5521920235398";

export const MENSAGEM_RAIO_X_PADRAO =
  "Olá! Quero agendar meu Raio-X de Margem.";

export const WHATSAPP_RAIO_X_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  MENSAGEM_RAIO_X_PADRAO
)}`;

export function buildWhatsAppUrl(mensagem: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

declare global {
  interface Window {
    fbq?: (
      command: string,
      eventName: string,
      params?: Record<string, string>
    ) => void;
  }
}

export function trackRaioXLead(origem: string) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "Lead", {
      content_name: "Raio-X de Margem",
      content_category: origem,
    });
  }
}

export function openRaioXModal(origem: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("estrato:open-raiox", { detail: { origem } })
    );
  }
}
