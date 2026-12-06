"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import HeroDashboardMockup from "./HeroDashboardMockup";
import { WHATSAPP_DIAGNOSTICO_URL } from "./contato";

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
        containerRef.current?.querySelectorAll<HTMLElement>(".hero-stagger, .hero-word")
          .forEach((el) => {
            el.style.opacity = "1";
            el.style.transform = "none";
          });
      };

      try {
        gsap.set(".hero-stagger, .hero-word", { opacity: 0, y: 28 });

        gsap.to(".hero-stagger", {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.1,
          onError: forceVisible,
        });

        // Palavras do headline surgem em sequência, suave, entre o badge e
        // o parágrafo — não é um bloco só entrando, é a frase se formando.
        gsap.to(".hero-word", {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.045,
          delay: 0.2,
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
      {/* Wrapper próprio position:relative — o `fill` do next/image exige um
          pai absolute/relative/fixed, e o section pai vira position:sticky
          no CSS do empilhamento (não elegível). */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-cafeteria-balcao.jpeg"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[38%_58%] md:object-[68%_38%]"
          style={{ filter: "brightness(0.65) saturate(1)" }}
        />
      </div>
      {/* Escurece a esquerda — onde o texto sempre fica — sem apagar o
          resto da imagem, que respira no restante do frame. */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11,12,13,.82) 0%, rgba(11,12,13,.62) 42%, rgba(11,12,13,.28) 72%, rgba(11,12,13,.05) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Atmosfera do hero — um brilho mineral sutil atrás do texto, nunca
          uma peça pra ser "entendida" ou decorativa. */}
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
              Controladoria de Margem para cafeterias e confeitarias
            </span>
          </div>

          <h1
            className="text-[#F2F0E9] text-3xl md:text-5xl lg:text-6xl leading-tight mb-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <span className="hero-word inline-block">Sem</span>{" "}
            <span className="hero-word inline-block">achismo.</span><br />
            <span className="hero-word inline-block">Sem</span>{" "}
            <span className="hero-word inline-block text-[#C16B45] italic"><em>feeling.</em></span><br />
            <span className="hero-word inline-block">Descubra</span>{" "}
            <span className="hero-word inline-block">pra</span>{" "}
            <span className="hero-word inline-block">onde</span>{" "}
            <span className="hero-word inline-block">vai</span>{" "}
            <span className="hero-word inline-block">seu</span>{" "}
            <span className="hero-word inline-block">lucro.</span>
          </h1>

          <p
            className="hero-stagger text-[#F2F0E9]/70 text-sm md:text-lg leading-snug md:leading-relaxed mb-4 line-clamp-3 md:line-clamp-none"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            A equipe Método Estrato monta as fichas técnicas dos seus produtos mais vendidos, acompanha o seu CMV e entrega todo mês um laudo mostrando onde a margem está vazando e o que ajustar. Você só fecha o caixa do dia.
          </p>

          <div className="hero-stagger flex flex-wrap gap-2 md:gap-3 mb-3 md:mb-4">
            <Button size="lg" asChild>
              <a href={WHATSAPP_DIAGNOSTICO_URL} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-sans)" }}>
                Quero um diagnóstico →
              </a>
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <a href="#como-funciona" style={{ fontFamily: "var(--font-sans)" }}>
                Ver como funciona
              </a>
            </Button>
          </div>

          <div className="hero-stagger flex flex-wrap gap-x-3 gap-y-1 md:gap-4">
            {["Feito pela equipe, não por você", "Laudo mensal de margem", "Dados protegidos — LGPD"].map((item) => (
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

        <HeroDashboardMockup />
      </div>

      <div
        className="scroll-cue absolute left-1/2 bottom-8 -translate-x-1/2"
        aria-hidden="true"
      >
        <span className="scroll-cue-line" />
      </div>
    </section>
  );
}
