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
  const stripFillRef = useRef<HTMLDivElement>(null);
  const stripValueRef = useRef<HTMLElement>(null);
  const stripLayerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let ticking = false;

    // O véu de "soterramento" (--bury) roda em qualquer largura — no
    // desktop a camada está fixa (sticky) e a próxima desliza por cima;
    // no mobile, sem pin, o mesmo cálculo ainda escurece a camada no
    // instante em que ela está saindo de cena, preservando a metáfora
    // sem tentar imitar a sobreposição real numa tela estreita.
    const bury = () => {
      const on = !reducedQuery.matches;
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
      const depthLabel = (pct * 42).toFixed(1);

      if (fillRef.current) fillRef.current.style.height = `${pct * 100}%`;
      if (valueRef.current) valueRef.current.textContent = depthLabel;
      if (stripFillRef.current) stripFillRef.current.style.width = `${pct * 100}%`;
      if (stripValueRef.current) stripValueRef.current.textContent = depthLabel;

      let next: string | null = null;
      const mid = window.innerHeight / 2;
      let current: string | null = null;
      document.querySelectorAll<HTMLElement>("[data-layer]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) current = el.dataset.layer ?? null;
      });
      next = current;
      if (!next) {
        const stack = document.querySelector(".stack");
        const passed = stack ? stack.getBoundingClientRect().bottom <= mid : false;
        next = passed ? "EMBASAMENTO" : "SUPERFÍCIE";
      }
      if (layerLabelRef.current && layerLabelRef.current.textContent !== next) {
        layerLabelRef.current.textContent = next;
      }
      if (stripLayerRef.current && stripLayerRef.current.textContent !== next) {
        stripLayerRef.current.textContent = next;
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
    <>
      {/* Desktop: rail vertical fixo à esquerda */}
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

      {/* Mobile: tira horizontal fina abaixo do header */}
      <div className="depth-strip" aria-hidden="true">
        <span className="depth-strip-read">
          PROF. <b ref={stripValueRef}>0.0</b>m
        </span>
        <div className="depth-strip-track">
          <div ref={stripFillRef} className="depth-strip-fill" />
        </div>
        <span ref={stripLayerRef} className="depth-strip-read">
          SUPERFÍCIE
        </span>
      </div>
    </>
  );
}
