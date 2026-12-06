import { WHATSAPP_DIAGNOSTICO_URL } from "./contato";

/** Botão editorial: cantos de 2px, texto à esquerda e seta fina à direita. */
export default function Cta({
  href = WHATSAPP_DIAGNOSTICO_URL,
  children = "Quero um diagnóstico",
  dark = false,
  className = "",
}: {
  href?: string;
  children?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-editorial ${dark ? "btn-editorial--dark" : ""} ${className}`}
    >
      <span>{children}</span>
      <span className="arrow" aria-hidden="true">→</span>
    </a>
  );
}
