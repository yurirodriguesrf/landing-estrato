"use client";

import { useEffect, useState } from "react";
import { WHATSAPP_DIAGNOSTICO_URL } from "./contato";

/** Barra discreta (mobile): entra depois do Hero e sai quando o CTA do fechamento aparece. */
export default function StickyCtaMobile() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("#hero");
    const fim = document.querySelector("#fechamento");
    if (!hero) return;

    let heroVisible = true;
    let fimVisible = false;
    const update = () => setVisible(!heroVisible && !fimVisible);

    const heroObs = new IntersectionObserver(
      ([e]) => {
        heroVisible = e.isIntersecting;
        update();
      },
      { threshold: 0 }
    );
    heroObs.observe(hero);

    let fimObs: IntersectionObserver | null = null;
    if (fim) {
      fimObs = new IntersectionObserver(
        ([e]) => {
          fimVisible = e.isIntersecting;
          update();
        },
        { threshold: 0 }
      );
      fimObs.observe(fim);
    }
    return () => {
      heroObs.disconnect();
      fimObs?.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 md:hidden flex items-center justify-between gap-4 px-5 border-t border-hairline-dark backdrop-blur-[10px] transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{
        background: "rgba(22, 21, 20, 0.94)",
        height: "calc(60px + env(safe-area-inset-bottom))",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
      inert={!visible}
    >
      <span className="text-sm text-on-dark">Diagnóstico no WhatsApp</span>
      <a
        href={WHATSAPP_DIAGNOSTICO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 min-h-12 px-4 rounded-[2px] bg-accent-dark text-obsidian text-sm font-medium no-underline"
      >
        Agendar <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
