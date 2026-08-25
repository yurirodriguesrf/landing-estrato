"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

const Hero3DScene = dynamic(() => import("./Hero3DScene"), { ssr: false });

/* Se o WebGL falhar por qualquer razão, engolimos o erro e deixamos só o
   gradiente de fallback — nunca deixamos a cena quebrar o hero. */
class Hero3DErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function Hero3D() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const el = wrapperRef.current;
    if (!el) return;

    // O primeiro callback do observer já habilita a renderização — evita
    // setState direto e síncrono no corpo do efeito.
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShouldRender(true);
        setInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full h-full" aria-hidden="true">
      {/* Glow de fallback — sempre presente, funciona mesmo sem JS/WebGL.
          Posicionado à direita, onde a cena 3D também fica, pra combinar
          com o texto ocupando a esquerda do hero. */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 65% at 72% 45%, rgba(193,107,69,0.28) 0%, rgba(232,168,56,0.10) 45%, transparent 75%)",
          filter: "blur(30px)",
        }}
      />
      {shouldRender && inView && (
        <Hero3DErrorBoundary>
          <div className="absolute inset-0">
            <Hero3DScene />
          </div>
        </Hero3DErrorBoundary>
      )}
    </div>
  );
}
