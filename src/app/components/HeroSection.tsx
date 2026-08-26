"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(useGSAP);

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className={`w-4 h-4 flex-shrink-0 ${className}`}
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Se qualquer coisa aqui falhar, forçamos visibilidade manualmente —
      // o headline e os CTAs nunca podem ficar presos em opacity:0.
      const forceVisible = () => {
        containerRef.current?.querySelectorAll<HTMLElement>(".hero-stagger")
          .forEach((el) => {
            el.style.opacity = "1";
            el.style.transform = "none";
          });
      };

      try {
        gsap.set(".hero-stagger", { opacity: 0, y: 32 });

        gsap.to(".hero-stagger", {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.1,
          onError: forceVisible,
        });

        // Rede de segurança: se por qualquer razão as tweens acima não
        // completarem, ninguém fica com o hero invisível pra sempre.
        const safety = window.setTimeout(forceVisible, 2500);
        return () => window.clearTimeout(safety);
      } catch {
        forceVisible();
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="layer relative overflow-hidden"
      style={{ "--z": 1, background: "linear-gradient(180deg, var(--rock) 0%, var(--strata-01) 100%)" } as React.CSSProperties}
      id="hero"
    >
      {/* Atmosfera do hero — só CSS, sem objeto 3D. Um brilho mineral sutil
          atrás do texto, nunca uma peça pra ser "entendida" ou decorativa. */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 78% 30%, rgba(193,107,69,.16) 0%, rgba(232,168,56,.06) 45%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-7 md:py-0">
        <div className="max-w-2xl">
          <div className="hero-stagger inline-flex items-center gap-2 bg-[#15171A] border border-[#262B2E] rounded-full px-4 py-1.5 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#C16B45] animate-pulse flex-shrink-0" aria-hidden="true" />
            <span
              className="text-[#F2F0E9]/70 text-xs"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Inteligência de gestão para cafeterias
            </span>
          </div>

          <h1
            className="hero-stagger text-[#F2F0E9] text-3xl md:text-5xl lg:text-6xl leading-tight mb-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Sem achismo.<br />
            Sem <em className="text-[#C16B45] italic">feeling.</em><br />
            Só dados que viram decisão.
          </h1>

          <p
            className="hero-stagger text-[#F2F0E9]/70 text-sm md:text-lg leading-snug md:leading-relaxed mb-4 line-clamp-3 md:line-clamp-none"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            O Método Estrato transforma o movimento do dia a dia em inteligência de gestão — para você saber exatamente onde está perdendo dinheiro, o que está funcionando e qual é o próximo passo.
          </p>

          <div className="hero-stagger flex flex-wrap gap-2 md:gap-3 mb-3 md:mb-4">
            <Button size="lg" asChild>
              <a href="https://metodoestrato.com/criar-conta" style={{ fontFamily: "var(--font-sans)" }}>
                Começar 14 dias grátis →
              </a>
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <a href="#como-funciona" style={{ fontFamily: "var(--font-sans)" }}>
                Ver como funciona
              </a>
            </Button>
          </div>

          <div className="hero-stagger flex flex-wrap gap-x-3 gap-y-1 md:gap-4">
            {["Sem cartão de crédito", "Cancele quando quiser", "Dados protegidos — LGPD"].map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 text-[#F2F0E9]/50 text-xs md:text-sm"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <CheckIcon className="text-[#C16B45]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className="scroll-cue absolute left-1/2 bottom-8 -translate-x-1/2 flex flex-col items-center gap-3"
        aria-hidden="true"
      >
        <span
          className="text-[#6E7679] text-[10.5px] tracking-[.22em] uppercase"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Descer
        </span>
        <span className="scroll-cue-line" />
      </div>
    </section>
  );
}
