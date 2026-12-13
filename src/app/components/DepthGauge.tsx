"use client";

import { useEffect, useState } from "react";

const DATUMS = [
  { id: "hero", label: "00 · Superfície", pos: 0 },
  { id: "metodo", label: "01 · 4 Camadas", pos: 24 },
  { id: "manifesto", label: "02 · Manifesto", pos: 46 },
  { id: "estela", label: "03 · Estela (Laudo)", pos: 60 },
  { id: "segmentos", label: "04 · Segmentos", pos: 74 },
  { id: "direcao", label: "05 · Direção", pos: 86 },
  { id: "contratacao", label: "06 · Proposta", pos: 96 },
];

/**
 * Régua estratigráfica interativa & motor leve de física de scroll (1 único rAF):
 * 1. Atualiza cota de profundidade e camada ativa;
 * 2. Faz theme-morphing suave do cabeçalho e do rail ao cruzar seções escuras;
 * 3. Aplica recuo físico sutil (scale 1 → 0.974) nos fichários sticky das 4 camadas.
 */
export default function DepthGauge() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    let ticking = false;

    const frame = () => {
      ticking = false;
      const y = window.scrollY || 0;
      const vh = window.innerHeight || 1;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      const pct = Math.min(1, Math.max(0, y / max));
      const depth = (pct * 42).toFixed(1);

      const mid = vh * 0.48;
      const headerY = 34;

      let currentLayer = "SUPERFÍCIE";
      let currentSectionId = "hero";
      document.querySelectorAll<HTMLElement>("[data-layer]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          currentLayer = el.dataset.layer ?? currentLayer;
          if (el.id) currentSectionId = el.id;
        }
      });

      let headerDark = false;
      let railDark = false;
      document
        .querySelectorAll<HTMLElement>('[data-theme="dark"]')
        .forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top <= headerY && r.bottom >= headerY) headerDark = true;
          if (r.top <= mid && r.bottom >= mid) railDark = true;
        });

      document.documentElement.dataset.headerTheme = headerDark
        ? "dark"
        : "light";
      document.documentElement.dataset.railTheme = railDark ? "dark" : "light";

      // Física sutil de empilhamento das 4 camadas
      const cards = document.querySelectorAll<HTMLElement>(".camada");
      cards.forEach((card, idx) => {
        const next = cards[idx + 1];
        if (!next) return;
        const cardRect = card.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const distance = nextRect.top - cardRect.top;
        // Quando o próximo cartão se aproxima do topo sticky (de 420px até 50px), recua até 0.976
        const coverPct = Math.min(1, Math.max(0, 1 - (distance - 50) / 360));
        const scale = (1 - coverPct * 0.024).toFixed(4);
        card.style.setProperty("--camada-scale", scale);
      });

      document
        .querySelectorAll<HTMLElement>("[data-depth-value]")
        .forEach((el) => {
          if (el.textContent !== depth) el.textContent = depth;
        });
      document
        .querySelectorAll<HTMLElement>("[data-depth-layer]")
        .forEach((el) => {
          if (el.textContent !== currentLayer) el.textContent = currentLayer;
        });
      document
        .querySelectorAll<HTMLElement>("[data-depth-fill]")
        .forEach((el) => {
          el.style.height = `${pct * 100}%`;
        });

      setActiveId((prev) => {
        const matched = DATUMS.some((d) => d.id === currentSectionId)
          ? currentSectionId
          : prev;
        return prev === matched ? prev : matched;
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

  const jumpTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside className="depth-rail" aria-label="Índice estratigráfico da página">
      <div className="depth-readout" aria-hidden="true">
        COTA <b data-depth-value>0.0</b> m
      </div>

      <div className="depth-rail-track">
        <div data-depth-fill className="depth-rail-fill" aria-hidden="true" />
        {DATUMS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => jumpTo(d.id)}
            data-active={activeId === d.id}
            style={{ top: `${d.pos}%` }}
            className="depth-tick"
            aria-label={`Ir para ${d.label}`}
          >
            <span className="depth-tick-label">{d.label}</span>
          </button>
        ))}
      </div>

      <div className="depth-readout" aria-hidden="true">
        <span data-depth-layer>SUPERFÍCIE</span>
      </div>
    </aside>
  );
}
