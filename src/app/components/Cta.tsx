"use client";

import { WHATSAPP_DIAGNOSTICO_URL, trackWhatsAppClick } from "./contato";

/** Botão editorial direcional com rastreamento de conversão no Meta Pixel. */
export default function Cta({
  href = WHATSAPP_DIAGNOSTICO_URL,
  children = "Agendar diagnóstico",
  dark = false,
  accent = false,
  origem = "cta",
  className = "",
}: {
  href?: string;
  children?: React.ReactNode;
  dark?: boolean;
  accent?: boolean;
  origem?: string;
  className?: string;
}) {
  const variant = dark
    ? "btn-editorial--dark"
    : accent
      ? "btn-editorial--accent"
      : "";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        if (href.includes("wa.me")) trackWhatsAppClick(origem);
      }}
      className={`btn-editorial ${variant} ${className}`}
    >
      <span>{children}</span>
      <span className="arrow" aria-hidden="true">
        →
      </span>
    </a>
  );
}
