"use client";

import { useEffect, useRef } from "react";

const FRASES = [
  { text: "“Estrato vem do solo:", accent: false },
  { text: "camadas que se firmam ao longo do tempo,", accent: false },
  { text: "cada uma sustentando a próxima.", accent: false },
  { text: "Um negócio lucrativo nasce do mesmo jeito —", accent: false },
  { text: "do balcão ao caixa, sem atalhos.”", accent: true },
];

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Progresso de 0 a 1 enquanto a seção cruza a zona nobre da tela
      const start = vh * 0.82;
      const end = vh * 0.18;
      const raw = (start - rect.top) / Math.max(1, start - end + rect.height * 0.35);
      const progress = Math.min(1, Math.max(0, raw));

      const total = wordsRef.current.length || 1;
      wordsRef.current.forEach((span, idx) => {
        if (!span) return;
        const threshold = idx / total;
        const local = Math.min(1, Math.max(0, (progress - threshold * 0.78) / 0.22));
        const opacity = 0.22 + local * 0.78;
        span.style.opacity = opacity.toFixed(3);
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  let wordCursor = 0;

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      data-layer="MANIFESTO"
      aria-labelledby="manifesto-titulo"
      className="relative overflow-hidden bg-paper hairline-top"
    >
      {/* Curvas de nível topográficas vetoriais sutis (referência Floema / estratigrafia) */}
      <svg
        viewBox="0 0 1200 520"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.07]"
      >
        <path
          d="M-80 120 C 260 60, 520 190, 880 130 C 1050 102, 1180 140, 1280 115"
          stroke="#1A1918"
          strokeWidth="1.2"
        />
        <path
          d="M-80 215 C 240 165, 560 280, 910 220 C 1070 192, 1180 230, 1280 205"
          stroke="#1A1918"
          strokeWidth="1.2"
        />
        <path
          d="M-80 315 C 290 275, 580 370, 930 310 C 1080 285, 1190 320, 1280 298"
          stroke="#9E3E22"
          strokeWidth="1.4"
        />
        <path
          d="M-80 415 C 310 385, 620 455, 950 402 C 1100 378, 1190 410, 1280 392"
          stroke="#1A1918"
          strokeWidth="1.2"
        />
      </svg>

      <div className="arch-shell relative py-28 md:py-44">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <p id="manifesto-titulo" className="eyebrow text-accent m-0">
              03 · Por que Estrato
            </p>
            <p className="font-mono text-[11px] text-ink-subtle mt-2 mb-0">
              PRINCÍPIO ESTRUTURAL
            </p>
          </div>

          <div className="lg:col-span-9">
            <blockquote className="m-0 font-serif text-[clamp(1.85rem,4.4vw,3.45rem)] leading-[1.13] tracking-[-0.02em] text-ink max-w-[26ch]">
              {FRASES.map((frase, fIdx) => {
                const words = frase.text.split(" ");
                return (
                  <span key={fIdx} className={frase.accent ? "italic text-accent" : ""}>
                    {words.map((w, wIdx) => {
                      const idx = wordCursor++;
                      return (
                        <span
                          key={`${fIdx}-${wIdx}`}
                          ref={(el) => {
                            wordsRef.current[idx] = el;
                          }}
                          className="inline-block transition-opacity duration-150"
                        >
                          {w}&nbsp;
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </blockquote>

            <p className="measure text-ink-muted mt-10 mb-0 text-base md:text-lg">
              O Método Estrato não substitui a sua sensibilidade de anfitrião e artesão. Ele entrega o que a sensibilidade sozinha não alcança na correria do serviço: a matemática exata da sua margem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
