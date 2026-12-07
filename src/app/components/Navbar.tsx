import { WHATSAPP_DIAGNOSTICO_URL } from "./contato";

const LINKS = [
  { href: "#metodo", label: "O Método" },
  { href: "#estela", label: "Estela" },
  { href: "#segmentos", label: "Segmentos" },
];

export default function Navbar() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <header
        className="fixed top-0 left-0 right-0 z-50 h-14 md:h-16 border-b border-hairline backdrop-blur-[10px]"
        style={{ background: "rgba(245, 242, 236, 0.88)" }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-full flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="inline-flex items-center min-h-12 font-serif text-lg md:text-xl whitespace-nowrap shrink-0 tracking-[-0.01em] text-ink no-underline"
            aria-label="Método Estrato — início da página"
          >
            Método Estrato
          </a>

          {/* Medidor de profundidade compacto (mobile e tablet); no desktop largo vira o rail lateral */}
          <p className="depth-readout text-[10px] sm:text-[11px] truncate max-w-[175px] sm:max-w-none xl:hidden m-0 ml-auto md:ml-0" aria-hidden="true">
            <span className="hidden sm:inline">PROF. </span><b data-depth-value>0.0</b>m · <span data-depth-layer>SUPERFÍCIE</span>
          </p>

          <div className="hidden md:flex items-center gap-7">
            <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
              {LINKS.map(({ href, label }) => (
                <a key={href} href={href} className="text-[0.9375rem] text-ink-muted link-quiet no-underline">
                  {label}
                </a>
              ))}
            </nav>
            <a
              href={WHATSAPP_DIAGNOSTICO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 min-h-12 text-[0.9375rem] font-medium text-ink link-quiet underline underline-offset-4"
            >
              Agendar diagnóstico <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
