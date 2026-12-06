import Reveal from "./RevealWrapper";

const PASSOS = [
  { num: "01", title: "Diagnóstico", desc: "Uma conversa pelo WhatsApp para entender a sua operação. A proposta vem depois." },
  { num: "02", title: "A equipe monta as fichas da Curva A", desc: "Fichas técnicas dos produtos mais vendidos, com insumos reais. O CMV de cada item é calculado por nós." },
  { num: "03", title: "Você fecha o dia", desc: "Faturamento e formas de pagamento, em cerca de 3 minutos. É a única tarefa que fica com você." },
  { num: "04", title: "Laudo mensal de margem", desc: "Todo mês a equipe entrega o laudo: onde a margem vazou e o que ajustar. No meio do caminho, a Estela manda alertas no seu e-mail." },
];

export default function ComoFunciona() {
  return (
    <section id="como-funciona" aria-labelledby="como-titulo" className="bg-surface">
      <Reveal className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="vline">
          <p className="eyebrow vtick text-ink-muted mb-5">Como funciona</p>
          <h2 id="como-titulo" className="text-ink mb-14 md:mb-16 max-w-3xl">
            Do diagnóstico ao primeiro laudo de <em>margem.</em>
          </h2>
          <ol className="list-none p-0 m-0">
            {PASSOS.map(({ num, title, desc }) => (
              <li
                key={num}
                className="vtick hairline-top grid md:grid-cols-[140px_1fr_1.4fr] gap-x-8 gap-y-3 py-8 md:py-10"
              >
                <span className="font-serif italic text-5xl md:text-6xl leading-none text-terracota" aria-hidden="true">
                  {num}
                </span>
                <h3 className="font-serif text-2xl leading-snug text-ink">
                  <span className="sr-only">Passo {num}: </span>
                  {title}
                </h3>
                <p className="text-ink-muted">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
