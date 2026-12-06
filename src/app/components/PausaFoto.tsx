import Image from "next/image";

/** Pausa fotográfica em sangria total (sem cantos, sem margens laterais). */
export default function PausaFoto({
  src,
  alt,
  aspect = "16 / 10",
  aspectDesktop = "21 / 9",
  legenda,
}: {
  src: string;
  alt: string;
  aspect?: string;
  aspectDesktop?: string;
  legenda?: string;
}) {
  return (
    <figure className="m-0 w-full">
      <div
        className="relative w-full overflow-hidden bg-surface [aspect-ratio:var(--ar)] md:[aspect-ratio:var(--ar-md)]"
        style={{ "--ar": aspect, "--ar-md": aspectDesktop } as React.CSSProperties}
      >
        <Image src={src} alt={alt} fill loading="lazy" sizes="100vw" className="object-cover" />
      </div>
      {legenda && (
        <figcaption className="eyebrow text-ink-muted max-w-6xl mx-auto px-6 pt-3">{legenda}</figcaption>
      )}
    </figure>
  );
}
