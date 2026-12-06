"use client";

import React, { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}

/**
 * Entrada sutil (opacity + translateY 12px), uma única vez.
 * O conteúdo nasce visível no HTML; só depois que o JS roda e o observer
 * está montado é que a classe de preparo é aplicada — se o JS falhar,
 * nada fica preso invisível.
 */
export default function Reveal({ children, className = "", as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    // Já visível na primeira pintura: não esconde, evita piscar no topo.
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    el.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return React.createElement(Tag, { ref, className }, children);
}
