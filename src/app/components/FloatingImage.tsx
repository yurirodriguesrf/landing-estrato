"use client";

import Image from "next/image";

interface FloatingImageProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
  /** Duração do ciclo de flutuação, em segundos. */
  duration?: number;
  /** Atraso pra dessincronizar cards vizinhos que usam o mesmo componente. */
  delay?: number;
}

/**
 * Objeto isolado (PNG com fundo transparente) com sombra suave e uma
 * flutuação contínua sutil — o tratamento visual pensado pras 6 imagens de
 * produto isoladas (ver prompts de geração). Respeita prefers-reduced-motion
 * via CSS puro (sem JS), então nunca depende de hidratação pra ficar estável.
 */
export default function FloatingImage({
  src,
  alt,
  size = 220,
  className = "",
  duration = 6,
  delay = 0,
}: FloatingImageProps) {
  return (
    <div
      className={`floating-image relative ${className}`}
      style={{
        width: size,
        height: size,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
    >
      <div className="floating-image-shadow" aria-hidden="true" />
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`${size}px`}
        className="object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]"
      />
    </div>
  );
}
