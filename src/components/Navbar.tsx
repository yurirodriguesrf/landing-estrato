"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setIsOpen(false);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-[#C16B45] focus:text-white focus:px-4 focus:py-2 focus:rounded"
      >
        Pular para o conteúdo
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#1F2124]/90 backdrop-blur-md border-b border-[#2E3237]"
            : "bg-transparent"
        }`}
        id="navbar"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-2.5 no-underline"
            aria-label="Método Estrato — página inicial"
          >
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#C16B45] text-white text-xs font-bold font-mono tracking-wider"
              aria-hidden="true"
            >
              ME
            </span>
            <span className="font-semibold text-[#F2F0E9] text-sm tracking-wide">
              Método Estrato
            </span>
          </a>

          <div className="flex items-center gap-6">
            <nav
              className="hidden md:flex items-center gap-6 text-sm text-[#8B8A85]"
              aria-label="Navegação principal"
            >
              {[
                ["#camadas", "As Camadas"],
                ["#estela", "Estela IA"],
                ["#segmentos", "Para quem é"],
                ["#planos", "Planos"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="hover:text-[#F2F0E9] transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>

            <a
              href="https://metodoestrato.com/criar-conta"
              className="hidden md:inline-flex items-center px-4 py-2 rounded bg-[#C16B45] hover:bg-[#A85A37] text-white text-sm font-medium transition-colors"
            >
              Começar grátis
            </a>

            <button
              className="md:hidden flex flex-col gap-1.5 p-2 text-[#F2F0E9]"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isOpen}
            >
              <span
                className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
          onClick={close}
        />
        <nav
          className={`absolute top-0 right-0 h-full w-72 bg-[#272A2E] border-l border-[#2E3237] flex flex-col gap-2 p-6 pt-20 transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
          aria-label="Navegação mobile"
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
              onClick={close}
              className="py-3 border-b border-[#2E3237] text-[#F2F0E9] text-base hover:text-[#C16B45] transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="https://metodoestrato.com/criar-conta"
            onClick={close}
            className="mt-4 inline-flex items-center justify-center px-4 py-3 rounded bg-[#C16B45] hover:bg-[#A85A37] text-white text-sm font-medium transition-colors"
          >
            Começar 14 dias grátis
          </a>
        </nav>
      </div>
    </>
  );
}
