"use client";

import { openRaioXModal } from "./contato";

/** Botão que abre o formulário de Raio-X de Margem no próprio site. */
export default function Cta({
  children = "Quero meu Raio-X de Margem",
  origem = "cta",
  className = "btn",
}: {
  children?: React.ReactNode;
  origem?: string;
  className?: string;
}) {
  return (
    <button type="button" onClick={() => openRaioXModal(origem)} className={className}>
      {children}
    </button>
  );
}
