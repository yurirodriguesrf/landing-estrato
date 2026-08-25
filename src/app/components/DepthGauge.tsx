"use client";

import { useEffect, useRef } from "react";

/**
 * Medidor de profundidade + motor do empilhamento (sticky stacking).
 *
 * Um único listener de scroll faz duas coisas, porque elas são a mesma
 * metáfora vista de dois jeitos:
 *  1. "Soterra" cada `.layer` conforme a próxima desliza por cima dela
 *     (a variável --bury lida pelo ::before em globals.css).
 *  2. Atualiza o medidor fixo (profundidade em "metros" + nome da camada
 *     atual), lido nos elementos com `data-layer` dentro de `.stack`.
 *
 * Efeito real só entre hero e camada 04 — depois do container `.stack`
 * a rolagem volta ao normal e o medidor mostra "EMBASAMENTO".
 */
export default function DepthGauge() {
  const fillRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLElement>(null);
  const layerLabelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stackingQuery = window.matchMedia("(min-width: 901px) and (min-height: 620px)");

    let ticking = false;

    const bury = () => {
      const on = stackingQuery.matches && !reducedQuery.matches;
      const layers = Array.from(document.querySelectorAll<HTMLElement>("section.layer"));
      for (let i = 0; i < layers.length; i++) {
        const next = layers[i + 1];
        let v = 0;
        if (on && next) {
          const top = next.getBoundingClientRect().top;
          v = 1 - Math.min(1, Math.max(0, top / window.innerHeight));
        }
        layers[i].style.setProperty("--bury", (v * 0.55).toFixed(3));
      }
    };

    const frame = () => {
      ticking = false;
      const y = window.scrollY || 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, y / max));

      if (fillRef.current) fillRef.current.style.height = `${pct * 100}%`;
      if (valueRef.current) valueRef.current.textContent = (pct * 42).toFixed(1);

      if (layerLabelRef.current) {
        const mid = window.innerHeight / 2;
        let current: string | null = null;
        document.querySelectorAll<HTMLElement>("[data-layer]").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top <= mid && r.bottom >= mid) current = el.dataset.layer ?? null;
        });
        let next: string | null = current;
        if (!next) {
          const stack = document.querySelector(".stack");
          const passed = stack ? stack.getBoundingClientRect().bottom <= mid : false;
          next = passed ? "EMBASAMENTO" : "SUPERFÍCIE";
        }
        if (layerLabelRef.current.textContent !== next) layerLabelRef.current.textContent = next;
      }

      bury();
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    frame();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <aside className="depth-gauge" aria-hidden="true">
      <div className="depth-gauge-read">
        PROF. <b ref={valueRef}>0.0</b> m
      </div>
      <div className="depth-gauge-track">
        <div className="depth-gauge-ticks">
          <span className="depth-gauge-tick" />
          <span className="depth-gauge-tick" />
          <span className="depth-gauge-tick" />
          <span className="depth-gauge-tick" />
          <span className="depth-gauge-tick" />
        </div>
        <div ref={fillRef} className="depth-gauge-fill" />
      </div>
      <div ref={layerLabelRef} className="depth-gauge-read">
        SUPERFÍCIE
      </div>
    </aside>
  );
}
