"use client";

import { useEffect } from "react";

/**
 * Medidor de profundidade (assinatura do Estrato).
 * Um único listener de scroll (throttle por requestAnimationFrame) atualiza:
 *  - os leitores no header (`data-depth-value` / `data-depth-layer`), que
 *    aparecem no mobile e no tablet;
 *  - o rail vertical fixo (≥1280px).
 * A camada atual vem dos elementos com `data-layer` que cruzam o meio da tela.
 */
export default function DepthGauge() {
  useEffect(() => {
    let ticking = false;
    const values = document.querySelectorAll<HTMLElement>("[data-depth-value]");
    const layers = document.querySelectorAll<HTMLElement>("[data-depth-layer]");
    const fills = document.querySelectorAll<HTMLElement>("[data-depth-fill]");

    const frame = () => {
      ticking = false;
      const y = window.scrollY || 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, y / max));
      const depth = (pct * 42).toFixed(1);

      const mid = window.innerHeight / 2;
      let current = "SUPERFÍCIE";
      document.querySelectorAll<HTMLElement>("[data-layer]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) current = el.dataset.layer ?? current;
      });

      values.forEach((el) => {
        if (el.textContent !== depth) el.textContent = depth;
      });
      layers.forEach((el) => {
        if (el.textContent !== current) el.textContent = current;
      });
      fills.forEach((el) => {
        el.style.height = `${pct * 100}%`;
      });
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
    <aside className="depth-rail" aria-hidden="true">
      <div className="depth-readout">
        PROF. <b data-depth-value>0.0</b> m
      </div>
      <div className="depth-rail-track">
        <div data-depth-fill className="depth-rail-fill" />
      </div>
      <div className="depth-readout">
        <span data-depth-layer>SUPERFÍCIE</span>
      </div>
    </aside>
  );
}
