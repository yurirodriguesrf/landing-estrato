import Image from "next/image";
import Reveal from "./RevealWrapper";

function Artefato({ rotulo, titulo, children }: { rotulo: string; titulo: string; children: React.ReactNode }) {
  return (
    <article className="hairline-top pt-6 flex flex-col">
      <div className="flex items-baseline justify-between gap-3 mb-6">
        <h3 className="eyebrow text-terracota-light">{titulo}</h3>
        <span className="eyebrow text-on-dark-muted whitespace-nowrap">{rotulo}</span>
      </div>
      {children}
    </article>
  );
}

export default function EstelaSection() {
  return (
    <section id="estela" aria-labelledby="estela-titulo" className="bg-obsidian text-on-dark on-dark">
      <Reveal className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="flex items-center gap-3 mb-6">
          <Image src="/images/estela-mark.webp" alt="" width={40} height={40} className="rounded-full" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold leading-tight">Estela</p>
            <p className="eyebrow text-on-dark-muted">CFO de bolso do seu negócio</p>
          </div>
        </div>
        <h2 id="estela-titulo" className="mb-5 max-w-3xl">
          A CFO de bolso que protege o seu <em>caixa.</em>
        </h2>
        <p className="measure text-on-dark-muted mb-16 md:mb-20">
          A Estela cruza os dados do seu negócio e leva a decisão até você: alerta toda semana, projeção de margem todo mês.
        </p>

        <div className="grid gap-14 md:gap-10 md:grid-cols-3">
          <Artefato titulo="Ficha técnica" rotulo="Exemplo ilustrativo">
            <p className="font-serif text-2xl mb-5">Cappuccino 200 ml</p>
            <ul className="text-sm text-on-dark-muted font-mono">
              {["Café moído", "Leite", "Copo e tampa"].map((i) => (
                <li key={i} className="hairline-top py-2.5 flex justify-between gap-4">
                  <span>{i}</span>
                  <span>insumo real</span>
                </li>
              ))}
              <li className="hairline-top py-2.5 flex justify-between gap-4 text-on-dark">
                <span>CMV do item</span>
                <span>calculado pela equipe</span>
              </li>
            </ul>
          </Artefato>

          <Artefato titulo="Alerta da Estela" rotulo="Exemplo ilustrativo">
            <p className="eyebrow text-on-dark-muted mb-3">Decisão da semana</p>
            <p className="text-sm text-on-dark leading-relaxed font-mono">
              Sua ficha técnica do cappuccino 200ml está há 22 dias sem revisão. O CMV teórico está acima da meta. Ajuste o preço em R$ 0,40 ou você perde margem essa semana.
            </p>
          </Artefato>

          <Artefato titulo="Laudo mensal" rotulo="Exemplo ilustrativo">
            <p className="eyebrow text-on-dark-muted mb-3">Onde a margem vazou</p>
            <ol className="text-sm text-on-dark list-none p-0 m-0 font-mono">
              {[
                "Produtos com custo de insumo em alta",
                "Itens da Curva A abaixo da margem-alvo",
                "Ajustes recomendados para o próximo mês",
              ].map((t, i) => (
                <li key={t} className="hairline-top py-2.5 flex gap-3">
                  <span className="eyebrow text-terracota-light pt-0.5">0{i + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </Artefato>
        </div>
      </Reveal>
    </section>
  );
}
