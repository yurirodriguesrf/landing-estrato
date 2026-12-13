"use client";

import { EstratoMark } from "./BrandMarks";
import {
  APP_ENTRAR_URL,
  WHATSAPP_DIAGNOSTICO_URL,
  trackWhatsAppClick,
} from "./contato";

const LINKS = [
  { href: "#metodo", label: "O Método" },
  { href: "#estela", label: "Estela" },
  { href: "#segmentos", label: "Segmentos" },
  { href: "#direcao", label: "Direção" },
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

          {/* Leitor estratigráfico compacto no mobile/tablet */}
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

            <span
              className="hidden lg:inline-block h-3.5 w-px bg-current opacity-20"
              aria-hidden="true"
            />

            <a
              href={APP_ENTRAR_URL}
              className="nav-muted hidden sm:inline-flex items-center gap-1 min-h-12 text-[0.85rem] font-mono tracking-[0.04em] link-quiet no-underline"
            >
              Entrar <span aria-hidden="true">↗</span>
            </a>

            <a
              href={WHATSAPP_DIAGNOSTICO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("header")}
              className="nav-ink inline-flex items-center gap-2.5 min-h-12 text-[0.9rem] font-medium link-quiet underline underline-offset-4"
            >
              Agendar diagnóstico <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
