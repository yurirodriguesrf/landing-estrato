import { WHATSAPP_DIAGNOSTICO_URL } from "./contato";

/** CTA editorial: cantos de 2px, tracking leve e seta fina à direita. */
export default function Cta({
  href = WHATSAPP_DIAGNOSTICO_URL,
  children = "Quero um diagnóstico",
  className = "",
}: {
  href?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const externo = href.startsWith("http");
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`btn btn-primary ${className}`}
    >
      <span>{children}</span>
      <span className="btn-arrow" aria-hidden="true">→</span>
    </a>
  );
}
