"use client";

import { EstratoMark } from "./BrandMarks";
import { openRaioXModal } from "./contato";

const LINKS = [
  { href: "#pontos-cegos", label: "Pontos cegos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#contratacao", label: "Valores" },
  { href: "#faq", label: "Dúvidas" },
];

export default function Navbar() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <div className="arch-shell h-full flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="nav-ink inline-flex items-center gap-3 min-h-12 font-serif text-lg md:text-[1.2rem] whitespace-nowrap shrink-0 tracking-[-0.015em] no-underline"
            aria-label="Método Estrato — início da página"
          >
            <EstratoMark size={28} />
            <span>Método Estrato</span>
          </a>

          <p
            className="depth-readout text-[10px] sm:text-[11px] truncate max-w-[175px] sm:max-w-none xl:hidden m-0 ml-auto md:ml-0"
            aria-hidden="true"
          >
            <span className="hidden sm:inline">COTA </span>
            <b data-depth-value>0.0</b>m ·{" "}
            <span data-depth-layer>SUPERFÍCIE</span>
          </p>

          <div className="hidden md:flex items-center gap-7">
            <nav
              className="hidden lg:flex items-center gap-7"
              aria-label="Navegação principal"
            >
              {LINKS.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="nav-muted text-[0.9rem] link-quiet no-underline"
                >
                  {label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => openRaioXModal("header")}
              className="nav-ink inline-flex items-center gap-2.5 min-h-12 text-[0.9rem] font-medium link-quiet underline underline-offset-4 bg-transparent border-0 p-0 cursor-pointer"
            >
              Quero meu Raio-X de Margem <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
