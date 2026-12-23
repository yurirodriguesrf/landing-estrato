import Image from "next/image";
import Cta from "./Cta";

export default function HeroSection() {
  return (
    <section
      id="hero"
      data-layer="SUPERFÍCIE"
      aria-labelledby="hero-titulo"
      className="bg-paper min-h-[100svh] flex flex-col justify-between pt-[var(--header-h)]"
    >
      <div className="arch-shell flex-1 flex flex-col justify-between py-7 md:py-10 lg:py-12">
        <div className="hidden md:flex items-center justify-between pb-5 border-b border-hairline">
          <p className="eyebrow text-accent m-0">
            Margem para cafeterias, bistrôs, padarias artesanais e confeitarias
          </p>
          <p className="eyebrow text-ink-subtle m-0 tnum">
            MÉTODO ESTRATO
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto py-4 md:py-8">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="md:hidden eyebrow text-accent mb-3">
              Margem para cafeterias, bistrôs, padarias artesanais e confeitarias
            </p>

            <h1 id="hero-titulo" className="h1-hero text-ink mb-5 md:mb-7">
              Você vê o que vende.{" "}
              <span className="block mt-1">
                Falta ver <em className="text-accent">quanto sobra</em>.
              </span>
            </h1>

            <p className="measure text-ink-muted text-base md:text-[1.125rem] leading-relaxed mb-7 md:mb-9">
              O Método Estrato desce camada por camada no seu negócio e mostra os pontos cegos da margem: preço, receita, compra e perda.
            </p>

            <div>
              <Cta accent origem="hero">
                Quero meu Raio-X de Margem
              </Cta>
            </div>

            <p className="mt-3.5 text-xs md:text-sm text-ink-muted mb-0">
              20 minutos, gratuito. Calculamos com você quanto sobra em 3 itens, depois dos insumos.
            </p>
          </div>

          <div className="lg:col-span-5 -mx-5 sm:mx-0">
            <figure className="m-0">
              <div className="relative w-full overflow-hidden bg-surface aspect-[4/3] sm:aspect-[4/4.6] lg:aspect-[3/3.8] border border-hairline rounded-[2px]">
                <Image
                  src="/images/hero-balcao.webp"
                  alt="Barista preparando café espresso em bancada de pedra travertino e aço escovado sob luz natural da manhã"
                  fill
                  preload
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
