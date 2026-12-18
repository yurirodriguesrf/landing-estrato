"use client";

import { openRaioXModal } from "./contato";

/** Botão editorial primário: abre o formulário de Raio-X de Margem no próprio site. */
export default function Cta({
  children = "Quero meu Raio-X de Margem",
  dark = false,
  accent = false,
  origem = "cta",
  className = "",
}: {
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
    <button
      type="button"
      onClick={() => openRaioXModal(origem)}
      className={`btn-editorial cursor-pointer ${variant} ${className}`}
    >
      <span>{children}</span>
      <span className="arrow" aria-hidden="true">
        →
      </span>
    </button>
  );
}
