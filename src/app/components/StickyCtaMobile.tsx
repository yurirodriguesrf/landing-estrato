"use client";

import { useEffect, useState } from "react";
import { WHATSAPP_DIAGNOSTICO_URL } from "./contato";

/** Barra fixa na zona do polegar: só aparece depois do Hero e some no rodapé. */
export default function StickyCtaMobile() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("#hero");
    const footer = document.querySelector("footer");
    if (!hero) return;

    let heroVisible = true;
    let footerVisible = false;
    const update = () => setVisible(!heroVisible && !footerVisible);

    const heroObs = new IntersectionObserver(
      ([e]) => {
        heroVisible = e.isIntersecting;
        update();
      },
      { threshold: 0 }
    );
    heroObs.observe(hero);

    let footerObs: IntersectionObserver | null = null;
    if (footer) {
      footerObs = new IntersectionObserver(
        ([e]) => {
          footerVisible = e.isIntersecting;
          update();
        },
        { threshold: 0 }
      );
      footerObs.observe(footer);
    }
    return () => {
      heroObs.disconnect();
      footerObs?.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 md:hidden bg-paper hairline-top px-5 pt-3 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      inert={!visible}
    >
      <a
        href={WHATSAPP_DIAGNOSTICO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary w-full"
      >
        <span>Quero um diagnóstico</span>
        <span className="btn-arrow" aria-hidden="true">→</span>
      </a>
    </div>
  );
}
