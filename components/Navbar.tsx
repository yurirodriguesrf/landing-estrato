"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-estrato-terracota focus:text-white focus:px-4 focus:py-2 focus:rounded"
      >
        Pular para o conteúdo
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-estrato-black/80 backdrop-blur-md border-b border-estrato-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            aria-label="Método Estrato — página inicial"
            className="flex items-center gap-2 no-underline"
          >
            <span className="font-mono text-xs font-semibold bg-estrato-terracota text-white px-2 py-1 rounded">
              ME
            </span>
            <span className="font-sans font-semibold text-estrato-cream text-sm tracking-wide">
              Método Estrato
            </span>
          </a>

          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-6" aria-label="Navegação principal">
              {[
                ["#camadas", "As Camadas"],
                ["#estela", "Estela IA"],
                ["#segmentos", "Para quem é"],
                ["#planos", "Planos"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="text-sm text-estrato-cream/70 hover:text-estrato-cream transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>
            <a
              href="https://metodoestrato.com/criar-conta"
              className="hidden md:inline-flex bg-estrato-terracota hover:bg-estrato-terracota/90 text-white text-sm font-semibold px-4 py-2 rounded transition-colors"
            >
              Começar grátis
            </a>
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label={drawerOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <span className={`block w-5 h-0.5 bg-estrato-cream transition-all ${drawerOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-estrato-cream transition-all ${drawerOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-estrato-cream transition-all ${drawerOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${drawerOpen ? "visible" : "invisible"}`}
      >
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity ${drawerOpen ? "opacity-100" : "opacity-0"}`}
          onClick={closeDrawer}
        />
        <nav
          aria-label="Navegação mobile"
          className={`absolute top-0 right-0 h-full w-72 bg-estrato-surface flex flex-col gap-2 p-8 pt-20 transition-transform duration-300 ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {[
            ["#camadas", "As Camadas"],
            ["#estela", "Estela IA"],
            ["#comparativo", "Comparativo"],
            ["#segmentos", "Para quem é"],
            ["#planos", "Planos"],
            ["#faq", "Dúvidas"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={closeDrawer}
              className="text-estrato-cream/80 hover:text-estrato-cream py-2 border-b border-estrato-border text-sm"
            >
              {label}
            </a>
          ))}
          <a
            href="https://metodoestrato.com/criar-conta"
            onClick={closeDrawer}
            className="mt-4 bg-estrato-terracota hover:bg-estrato-terracota/90 text-white text-sm font-semibold px-4 py-3 rounded text-center transition-colors"
          >
            Começar 14 dias grátis
          </a>
        </nav>
      </div>
    </>
  );
}
