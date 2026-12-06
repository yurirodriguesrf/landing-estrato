import Image from "next/image";
import Reveal from "./RevealWrapper";

function Artefato({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <article className="bg-obsidian-card border border-hairline-dark rounded-[2px] p-6 flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-6">
        <h3 className="eyebrow text-accent-dark font-mono">{titulo}</h3>
        <span className="font-mono text-[10px] tracking-[0.08em] text-on-dark-muted text-right">EXEMPLO ILUSTRATIVO</span>
      </div>
      {children}
    </article>
  );
}

const RAIO_X = [
  ["Custo de insumo", "R$ 4,10"],
  ["Perda", "6%"],
  ["Taxa", "3,5%"],
  ["Margem real", "31%"],
];

export default function EstelaSection() {
  return (
    <section
      id="estela"
      data-layer="ESTELA"
      aria-labelledby="estela-titulo"
      className="bg-obsidian text-on-dark on-dark"
    >
      <Reveal className="max-w-6xl mx-auto px-5 md:px-8 py-[88px] md:py-[136px]">
        <div className="flex items-center gap-3 mb-6">
          <Image src="/images/estela-mark.webp" alt="" width={40} height={40} className="rounded-full" aria-hidden="true" />
          <p className="eyebrow text-accent-dark m-0">Estela • Inteligência dedicada</p>
        </div>
        <h2 id="estela-titulo" className="text-[clamp(2.25rem,9vw,3.75rem)] leading-[1.04] tracking-[-0.02em] mb-6 max-w-3xl">
          A CFO de bolso que <em>vigia o seu caixa.</em>
        </h2>
        <p className="measure text-on-dark-muted mb-14 md:mb-20">
          Ela cruza suas fichas técnicas com seus fechamentos e entrega decisões prontas no seu e-mail e no laudo mensal — antes do prejuízo aparecer.
        </p>

        <div className="grid gap-5 md:grid-cols-3">
          <Artefato titulo="Alerta semanal de margem">
            <p className="font-mono text-[11px] tracking-[0.06em] text-on-dark-muted mb-3">DECISÃO DA SEMANA</p>
            <p className="m-0 text-[0.9375rem] leading-relaxed">
              O leite integral subiu na última nota. O cappuccino 200ml está com CMV acima da meta: ajuste o preço em R$ 0,40 ou perca cerca de R$ 142 de margem nesta semana.
            </p>
          </Artefato>

          <Artefato titulo="Raio-X de produto · Curva A">
            <p className="font-serif text-2xl mb-4">Cappuccino 200ml</p>
            <dl className="m-0 font-mono text-[12px] tnum">
              {RAIO_X.map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex justify-between gap-4 py-2.5 border-t border-hairline-dark ${i === RAIO_X.length - 1 ? "text-accent-dark" : ""}`}
                >
                  <dt>{k}</dt>
                  <dd className="m-0">{v}</dd>
                </div>
              ))}
            </dl>
          </Artefato>

          <Artefato titulo="Decisões do laudo mensal">
            <ol className="list-none p-0 m-0 text-[0.9375rem]">
              {[
                "Revisar o preço dos itens da Curva A com custo em alta.",
                "Renegociar o insumo que mais subiu no mês.",
                "Testar um combo para empurrar o item de maior margem.",
              ].map((t, i) => (
                <li key={t} className={`flex gap-4 py-3 ${i > 0 ? "border-t border-hairline-dark" : ""}`}>
                  <span className="font-mono text-[11px] text-accent-dark pt-1">0{i + 1}</span>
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
