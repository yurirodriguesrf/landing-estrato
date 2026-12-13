"use client";

import { useEffect, useState } from "react";
import { WHATSAPP_DIAGNOSTICO_URL, trackWhatsAppClick } from "./contato";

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
      className={`fixed bottom-0 left-0 right-0 z-40 md:hidden flex items-center justify-between gap-4 px-5 border-t border-hairline-dark backdrop-blur-[12px] transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{
        background: "rgba(22, 21, 20, 0.94)",
        height: "calc(62px + env(safe-area-inset-bottom))",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
      inert={!visible}
    >
      <div className="min-w-0">
        <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-accent-dark">
          Arquitetura de Lucro
        </span>
        <span className="block text-xs text-on-dark truncate">
          Diagnóstico sob medida
        </span>
      </div>
      <a
        href={WHATSAPP_DIAGNOSTICO_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("sticky_mobile")}
        className="inline-flex items-center gap-2.5 min-h-11 px-4 rounded-[2px] bg-accent-dark text-obsidian text-sm font-medium no-underline shrink-0"
      >
        Agendar <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
