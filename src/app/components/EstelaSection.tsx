import Image from "next/image";
import Reveal from "./RevealWrapper";

function Artefato({ rotulo, titulo, children }: { rotulo: string; titulo: string; children: React.ReactNode }) {
  return (
    <article className="border border-hairline-dark rounded-lg p-6 flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-5">
        <h3 className="eyebrow text-terracota-light">{titulo}</h3>
        <span className="eyebrow text-on-dark-muted border border-hairline-dark rounded-sm px-2 py-0.5 whitespace-nowrap">
          {rotulo}
        </span>
      </div>
      {children}
    </article>
  );
}

export default function EstelaSection() {
  return (
    <section id="estela" aria-labelledby="estela-titulo" className="bg-obsidian text-on-dark on-dark">
      <Reveal className="max-w-6xl mx-auto px-6 py-16 md:py-24">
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
        <p className="measure text-on-dark-muted mb-4">
          A Estela não é um chatbot genérico. Ela cruza as quatro camadas do seu negócio — operacional, financeiro, resultado e crescimento — para decidir com você: quando reajustar um preço, qual produto revisar, onde a margem está escapando.
        </p>
        <p className="measure text-on-dark-muted mb-12 md:mb-16">
          Toda semana, um alerta direto no seu e-mail — antes que o problema vire prejuízo. Todo mês, uma projeção completa de caixa e margem, gerada a partir dos seus fechamentos reais e disponível a partir de 7 dias de dados. Sem precisar ir buscar — a decisão vem até você.
        </p>

        <div className="grid gap-5 md:grid-cols-3">
          <Artefato titulo="Ficha técnica" rotulo="Exemplo ilustrativo">
            <p className="font-serif text-xl mb-4">Cappuccino 200 ml</p>
            <ul className="text-sm text-on-dark-muted">
              {["Café moído", "Leite", "Copo e tampa"].map((i) => (
                <li key={i} className="hairline-top py-2.5 flex justify-between gap-4">
                  <span>{i}</span>
                  <span className="eyebrow">insumo real</span>
                </li>
              ))}
              <li className="hairline-top py-2.5 flex justify-between gap-4 text-on-dark">
                <span>CMV do item</span>
                <span className="eyebrow">calculado pela equipe</span>
              </li>
            </ul>
          </Artefato>

          <Artefato titulo="Alerta da Estela" rotulo="Exemplo ilustrativo">
            <p className="eyebrow text-on-dark-muted mb-3">Decisão da semana</p>
            <p className="text-sm text-on-dark leading-relaxed">
              Sua ficha técnica do cappuccino 200ml está há 22 dias sem revisão. O CMV teórico está acima da meta. Ajuste o preço em R$ 0,40 ou você perde margem essa semana.
            </p>
          </Artefato>

          <Artefato titulo="Laudo mensal" rotulo="Exemplo ilustrativo">
            <p className="eyebrow text-on-dark-muted mb-3">Onde a margem vazou</p>
            <ol className="text-sm text-on-dark list-none p-0 m-0">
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
