"use client";

import { EstratoMark } from "./BrandMarks";
import { openRaioXModal } from "./contato";

export default function Navbar() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <header className="topo">
        <a className="marca" href="#hero" aria-label="Método Estrato — início da página">
          <EstratoMark />
          <span>Método Estrato</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#camadas">Camadas</a>
          <a href="#planos">Planos</a>
          <a href="#faq">Dúvidas</a>
          <button type="button" onClick={() => openRaioXModal("header")}>Raio-X gratuito</button>
        </nav>
      </header>
    </>
  );
}
