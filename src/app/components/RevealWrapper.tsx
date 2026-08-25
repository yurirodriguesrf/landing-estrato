"use client";

import React, { useLayoutEffect, useRef, useState } from "react";

interface RevealWrapperProps {
  children: React.ReactNode;
  delay?: 0 | 1 | 2 | 3;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

const DELAY_MS: Record<number, number> = { 0: 0, 1: 100, 2: 200, 3: 300 };

export default function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: RevealWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  // Estado inicial é sempre visível. Só escondemos depois que o efeito
  // confirma que o JS está rodando e o observer foi montado — assim, se o
  // JS falhar por qualquer razão, o conteúdo nunca fica preso invisível
  // (diferente da versão anterior, que dependia de uma classe CSS com
  // opacity:0 como padrão, sem nenhuma rede de segurança).
  const [hidden, setHidden] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // O primeiro callback do observer já resolve o estado inicial real
    // (visível ou não) — evita setState direto e síncrono no corpo do efeito.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setHidden(!entry.isIntersecting);
          if (entry.isIntersecting) observer.unobserve(el);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 120px 0px" }
    );
    observer.observe(el);

    // Rede de segurança: se o observer nunca disparar por algum motivo,
    // ninguém fica com a seção invisível pra sempre.
    const safety = window.setTimeout(() => setHidden(false), 2500);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return React.createElement(
    Tag,
    {
      ref,
      className: `reveal ${className}`,
      style: {
        opacity: hidden ? 0 : 1,
        transform: hidden ? "translateY(24px)" : "none",
        transitionDelay: delay > 0 ? `${DELAY_MS[delay]}ms` : undefined,
      },
    },
    children
  );
}
