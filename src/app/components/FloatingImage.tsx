import Image from "next/image";

interface FloatingImageProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

/**
 * Objeto isolado (PNG com fundo transparente) com drop-shadow no recorte e
 * uma sombra elíptica difusa abaixo — o contraste entre a sombra "solta" do
 * chão e a nitidez do objeto é o que lê como flutuação. Sem animação: a
 * imagem fica parada, só a sombra vende o efeito.
 */
export default function FloatingImage({
  src,
  alt,
  size = 220,
  className = "",
}: FloatingImageProps) {
  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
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
