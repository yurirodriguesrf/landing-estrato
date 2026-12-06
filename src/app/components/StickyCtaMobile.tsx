"use client";

import { useEffect, useState } from "react";
import { WHATSAPP_DIAGNOSTICO_URL } from "./contato";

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
      ([e]) => { heroVisible = e.isIntersecting; update(); },
      { threshold: 0 }
    );
    heroObs.observe(hero);

    let footerObs: IntersectionObserver | null = null;
    if (footer) {
      footerObs = new IntersectionObserver(
        ([e]) => { footerVisible = e.isIntersecting; update(); },
        { threshold: 0, rootMargin: "0px 0px -10% 0px" }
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
      className={`fixed bottom-0 left-0 right-0 z-[80] md:hidden bg-[#0B0C0D] border-t border-[#262B2E] px-5 py-3 flex items-center justify-between gap-4 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div style={{ fontFamily: "var(--font-sans)" }}>
        <div className="text-[#F2F0E9] text-sm font-semibold">Controladoria de Margem</div>
        <div className="text-[#F2F0E9]/50 text-xs">Proposta após diagnóstico</div>
      </div>
      <a
        href={WHATSAPP_DIAGNOSTICO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#C16B45] hover:bg-[#A85A38] text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors no-underline flex-shrink-0"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        Diagnóstico →
      </a>
    </div>
  );
}
