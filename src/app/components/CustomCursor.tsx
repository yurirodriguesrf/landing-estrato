"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor customizado — o mesmo tratamento do artefato corte vertical e do
 * floema.com: um círculo com mix-blend-mode:difference que segue o mouse
 * com lerp suave e cresce/vira terracota sobre elementos interativos.
 * Desabilitado sozinho fora de telas com mouse de verdade (ver CSS).
 */
export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasHover = window.matchMedia("(hover: hover)").matches;
    const cursor = ref.current;
    if (!cursor || reduced || !hasHover) return;

    let cx = -100, cy = -100, tx = -100, ty = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const onLeave = () => cursor.classList.add("is-hidden");
    const onEnter = () => cursor.classList.remove("is-hidden");
    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest?.("a,button,input,textarea,[role='button'],.camada-card,.faq-item")) {
        cursor.classList.add("is-active");
      }
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest?.("a,button,input,textarea,[role='button'],.camada-card,.faq-item")) {
        cursor.classList.remove("is-active");
      }
    };

    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx - 13}px, ${cy - 13}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return <div ref={ref} className="cursor" aria-hidden="true" />;
}
