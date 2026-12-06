import { WHATSAPP_DIAGNOSTICO_URL } from "./contato";

export default function Navbar() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-50 bg-paper hairline-bottom">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="inline-flex items-center min-h-12 font-serif text-xl tracking-[-0.01em] text-ink no-underline"
            aria-label="Método Estrato — início da página"
          >
            Método Estrato
          </a>
          <a
            href={WHATSAPP_DIAGNOSTICO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden md:inline-flex"
          >
            Quero um diagnóstico
          </a>
        </div>
      </header>
    </>
  );
}
