"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setIsOpen(false);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      close();
    }
  };

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-[#C16B45] focus:text-white focus:px-4 focus:py-2 focus:rounded"
      >
        Pular para o conteúdo
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-[#1F2124]/95 backdrop-blur-sm border-b border-[#2E3237]"
            : "bg-transparent"
        }`}
        id="navbar"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-2.5 no-underline"
            aria-label="Método Estrato — página inicial"
          >
            <span
              className="w-[34px] h-[34px] min-w-[34px] rounded-full bg-[#C16B45] flex items-center justify-center text-[#F2F0E9] text-[15px]"
              style={{ fontFamily: "var(--font-serif)", paddingTop: "0.1em" }}
              aria-hidden="true"
            >
              ME
            </span>
            <span
              className="text-[#F2F0E9] text-[18px] tracking-[0.01em]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Método Estrato
            </span>
          </a>

          <div className="flex items-center gap-6">
            <nav
              className="hidden md:flex items-center gap-6"
              aria-label="Navegação principal"
            >
              {[
                { href: "#dashboard", label: "O painel" },
                { href: "#camadas", label: "As Camadas" },
                { href: "#estela", label: "Estela IA" },
                { href: "#segmentos", label: "Para quem é" },
                { href: "#planos", label: "Planos" },
              ].map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => handleAnchor(e, href)}
                  className="text-[#F2F0E9]/70 hover:text-[#F2F0E9] text-sm transition-colors no-underline"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {label}
                </a>
              ))}
            </nav>

            <a
              href="https://metodoestrato.com/criar-conta"
              className="hidden md:inline-flex bg-[#C16B45] hover:bg-[#A85A38] text-white text-sm font-semibold px-4 py-2 rounded transition-colors no-underline"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Começar grátis
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isOpen}
            >
              <span
                className={`block w-5 h-0.5 bg-[#F2F0E9] transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block w-5 h-0.5 bg-[#F2F0E9] transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block w-5 h-0.5 bg-[#F2F0E9] transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer — fora do header para não herdar backdrop-filter */}
      <div
        className={`fixed inset-0 top-16 bg-[#1F2124] z-[90] flex flex-col gap-6 px-6 py-8 md:hidden transition-all duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!isOpen}
      >
        <nav className="flex flex-col gap-5" aria-label="Navegação mobile">
          {[
            { href: "#dashboard", label: "O painel" },
            { href: "#camadas", label: "As Camadas" },
            { href: "#estela", label: "Estela IA" },
            { href: "#comparativo", label: "Comparativo" },
            { href: "#segmentos", label: "Para quem é" },
            { href: "#planos", label: "Planos" },
            { href: "#faq", label: "Dúvidas" },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleAnchor(e, href)}
              className="text-[#F2F0E9] text-lg font-medium no-underline border-b border-[#2E3237] pb-4"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {label}
            </a>
          ))}
          <a
            href="https://metodoestrato.com/criar-conta"
            className="mt-2 bg-[#C16B45] hover:bg-[#A85A38] text-white font-semibold px-6 py-3 rounded text-center no-underline transition-colors"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Começar 14 dias grátis
          </a>
        </nav>
      </div>
    </>
  );
}
