"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import Hero3D from "./Hero3D";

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
        containerRef.current?.querySelectorAll<HTMLElement>(".hero-stagger, .hero-visual")
          .forEach((el) => {
            el.style.opacity = "1";
            el.style.transform = "none";
          });
      };

      try {
        gsap.set(".hero-stagger", { opacity: 0, y: 32 });
        gsap.set(".hero-visual", { opacity: 0, scale: 0.97 });

        gsap.to(".hero-stagger", {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.1,
          onError: forceVisible,
        });

        gsap.to(".hero-visual", {
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power2.out",
          delay: 0.5,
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
      className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-32"
      id="hero"
    >
      {/* Cena 3D como atmosfera de fundo — não é uma peça pra ser "entendida",
          é clima. Bem apagada e desfocada, nunca compete com o texto. */}
      <div
        className="hero-visual absolute inset-0 z-0 opacity-45 blur-[3px] scale-110"
        aria-hidden="true"
      >
        <Hero3D />
      </div>

      {/* Scrim — garante contraste do texto independente do que a cena 3D
          estiver fazendo. Mais escuro à esquerda (onde o texto fica), mais
          aberto à direita. */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(31,33,36,.94) 0%, rgba(31,33,36,.82) 40%, rgba(31,33,36,.55) 75%, rgba(31,33,36,.35) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <div className="hero-stagger inline-flex items-center gap-2 bg-[#272A2E] border border-[#2E3237] rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#C16B45] animate-pulse flex-shrink-0" aria-hidden="true" />
            <span
              className="text-[#F2F0E9]/70 text-xs"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Inteligência de gestão para cafeterias
            </span>
          </div>

          <h1
            className="hero-stagger text-[#F2F0E9] text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Sem achismo.<br />
            Sem <em className="text-[#C16B45] italic">feeling.</em><br />
            Só dados que viram decisão.
          </h1>

          <p
            className="hero-stagger text-[#F2F0E9]/70 text-lg leading-relaxed mb-8"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            O Método Estrato transforma o movimento do dia a dia em inteligência de gestão — para você saber exatamente onde está perdendo dinheiro, o que está funcionando e qual é o próximo passo.
          </p>

          <div className="hero-stagger flex flex-wrap gap-3 mb-6">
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

          <div className="hero-stagger flex flex-wrap gap-4">
            {["Sem cartão de crédito", "Cancele quando quiser", "Dados protegidos — LGPD"].map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 text-[#F2F0E9]/50 text-sm"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <CheckIcon className="text-[#C16B45]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
