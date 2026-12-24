/* eslint-disable @next/next/no-img-element */
import Cta from "./Cta";

export default function Fechamento() {
  return (
    <section className="final" id="fechamento">
 <svg className="seam" viewBox="0 0 1200 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 11 C90 8 150 13 260 10 S420 7 520 11 660 15 760 10 930 6 1010 10 1140 13 1200 9"/></svg>
 <div className="trio"><img src="/images/v2/cafeterias.webp" alt="Xícara de café" loading="lazy" /><img src="/images/v2/cardapio.webp" alt="Pão de fermentação natural cortado" loading="lazy" /><img src="/images/v2/confeitarias.webp" alt="Torta de frutas vermelhas" loading="lazy" /></div>
 <h2 data-rise>Comece por três itens do seu cardápio.</h2>
 <p>No Raio-X de Margem, calculamos com você quanto sobra em cada um deles depois dos insumos. Gratuito, 20 minutos.</p>
 <Cta className="btn claro" origem="fechamento">Quero meu Raio-X de Margem</Cta>
</section>
  );
}
