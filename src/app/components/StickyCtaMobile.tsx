"use client";

import { useEffect, useRef, useState } from "react";

export default function StickyCtaMobile() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero-section");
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
      className={`fixed bottom-0 left-0 right-0 z-[80] md:hidden bg-[#1F2124] border-t border-[#2E3237] px-5 py-3 flex items-center justify-between gap-4 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div style={{ fontFamily: "var(--font-sans)" }}>
        <div className="text-[#F2F0E9] text-sm font-semibold">14 dias grátis</div>
        <div className="text-[#F2F0E9]/50 text-xs">Sem cartão de crédito</div>
      </div>
      <a
        href="https://metodoestrato.com/criar-conta"
        className="bg-[#C16B45] hover:bg-[#A85A38] text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors no-underline flex-shrink-0"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        Começar →
      </a>
    </div>
  );
}
