/* eslint-disable @next/next/no-img-element */
import Cta from "./Cta";
import ComoFunciona from "./ComoFunciona";

export default function Cenas() {
  return (
    <>

<section className="corte" id="hero">
 <div className="palco">
  <div className="heroi">
   <h1><span className="linha"><span className="w"><span style={{ "--i": 0 } as React.CSSProperties}>Você</span></span> <span className="w"><span style={{ "--i": 1 } as React.CSSProperties}>cuida</span></span> <span className="w"><span style={{ "--i": 2 } as React.CSSProperties}>da</span></span> <span className="w"><span style={{ "--i": 3 } as React.CSSProperties}>casa.</span></span></span><span className="linha"><span className="w"><span style={{ "--i": 4 } as React.CSSProperties}>Nós</span></span> <span className="w"><span style={{ "--i": 5 } as React.CSSProperties}>cuidamos</span></span> <span className="w"><span style={{ "--i": 6 } as React.CSSProperties}>da</span></span> <span className="w"><span style={{ "--i": 7 } as React.CSSProperties}>margem.</span></span></span></h1>
   <div className="heroi-pe">
    <p>Inteligência de Gestão para cafeterias, bistrôs, padarias artesanais e confeitarias. Você envia os dados. Nós operamos o sistema, fazemos as contas de margem e CMV e dizemos o que ajustar primeiro.</p>
    <div><Cta className="btn claro" origem="hero">Quero meu Raio-X de Margem</Cta><p className="nota">Gratuito, 20 minutos, 3 itens do seu cardápio.</p></div>
   </div>
  </div>
  <figure className="fresta"><picture><source media="(max-width:860px)" srcSet="/images/v2/abertura-9x16.webp" /><img src="/images/v2/abertura-16x9.webp" alt="Mãos pesando grãos de café na balança, no balcão" fetchPriority="high" /></picture></figure>
  <div className="fundo">
   <h2>Na superfície está o faturamento.</h2>
   <p>A margem se decide embaixo.</p>
   <ul><li><b>Preço</b> que não acompanhou o custo</li><li><b>Receita</b> servida fora da ficha</li><li><b>Compra</b> que rende menos</li><li><b>Perda</b> que ninguém anota</li></ul>
  </div>
 </div>
</section>

<section className="camadas" id="camadas" aria-labelledby="t-camadas">
 <div className="intro"><h2 id="t-camadas" data-rise>Quatro camadas. Cada uma responde o que a de cima deixa aberto.</h2></div>
 <div className="rolo"><div className="palco">
<article className="cena" data-i="0">
  <div className="cena-img"><picture><source media="(max-width:860px)" srcSet="/images/v2/cardapio-9x16.webp" /><img src="/images/v2/cardapio-16x9.webp" alt="Pão de fermentação natural e tortinha de frutas cortados ao meio" /></picture></div>
  <div className="cena-txt">
    <p className="cena-meta"><span>Camada 1, Cardápio</span><span>Prime e Platinum</span></p>
    <h3>Quanto sobra em cada item?</h3>
    <p>Fazemos a ficha técnica do cardápio inteiro, sem limite de itens, e atualizamos o custo pelas suas notas, toda semana.</p>
    <p className="cego">Pontos cegos: preço que não acompanhou o custo e porção fora da receita.</p>
  </div>
</article>
<article className="cena" data-i="1">
  <div className="cena-img"><picture><source media="(max-width:860px)" srcSet="/images/v2/estoque-9x16.webp" /><img src="/images/v2/estoque-16x9.webp" alt="Mãos anotando a contagem de estoque ao lado de um pote de café" loading="lazy" /></picture></div>
  <div className="cena-txt">
    <p className="cena-meta"><span>Camada 2, Estoque</span><span>Prime e Platinum</span></p>
    <h3>O que se compra e o que se usa batem?</h3>
    <p>Você conta o estoque principal. Comparamos com o que as vendas deveriam ter consumido e separamos o que se perdeu.</p>
    <p className="cego">Pontos cegos: compra que rende menos e perda que ninguém anota.</p>
  </div>
</article>
<article className="cena" data-i="2">
  <div className="cena-img"><picture><source media="(max-width:860px)" srcSet="/images/v2/resultado-9x16.webp" /><img src="/images/v2/resultado-16x9.webp" alt="Caderno, caneta e xícara no balcão depois do fechamento" loading="lazy" /></picture></div>
  <div className="cena-txt">
    <p className="cena-meta"><span>Camada 3, Resultado</span><span>Platinum</span></p>
    <h3>Quanto sobrou no mês?</h3>
    <p>Somamos as despesas da loja e mostramos o resultado do mês e quanto é preciso vender para pagar as contas.</p>
    <p className="cego">O item certo ainda pode fechar um mês errado.</p>
  </div>
</article>
<article className="cena" data-i="3">
  <div className="cena-img"><picture><source media="(max-width:860px)" srcSet="/images/v2/direcao-9x16.webp" /><img src="/images/v2/direcao-16x9.webp" alt="Mãos reorganizando cartões do cardápio no balcão" loading="lazy" /></picture></div>
  <div className="cena-txt">
    <p className="cena-meta"><span>Camada 4, Direção</span><span>Platinum</span></p>
    <h3>O que fazer agora — e o que foi feito?</h3>
    <p>Metas do mês e um plano de ação com responsável e prazo. A cada 15 dias, voltamos ao que foi feito e ao efeito.</p>
    <p className="cego">Decisão sem acompanhamento vira intenção.</p>
  </div>
</article>
   <div className="veio" aria-hidden="true"><i></i></div>
 </div></div>
</section>

<ComoFunciona />

<section className="entrega" aria-labelledby="t-entrega">
 <div className="palco">
  <div className="entrega-txt">
   <h2 id="t-entrega" data-rise>Você não recebe um sistema para alimentar. Recebe o mês explicado.</h2>
   <p>Cada número diz de onde veio. O que faltar aparece como pendente: nada é completado por suposição.</p>
  </div>
  <div className="pilha">
<article className="folha" data-i="0">
  <header><h3>Relatório do mês</h3><p>Até o 5º dia útil. Prime e Platinum.</p></header>
  <dl><div><dt>1. Preço</dt><dd>Rever o preço do item cujo custo subiu.</dd></div><div><dt>2. Receita</dt><dd>Voltar a porção do item à ficha técnica.</dd></div><div><dt>3. Perda</dt><dd>Ajustar a produção do que sobra na vitrine.</dd></div></dl>
  <footer><span>Três ajustes, em ordem de prioridade.</span><span>Modelo ilustrativo, sem dados de cliente</span></footer>
</article>
<article className="folha" data-i="1">
  <header><h3>Ficha do item</h3><p>Atualizada pelas notas. Prime e Platinum.</p></header>
  <dl><div><dt>Insumos</dt><dd>Quantidade de cada um e último preço pago.</dd></div><div><dt>Rendimento</dt><dd>Porções por receita e fator de perda.</dd></div><div><dt>Margem</dt><dd>Preço menos taxas, imposto e insumos.</dd></div></dl>
  <footer><span>O que entrou na conta fica à vista.</span><span>Modelo ilustrativo, sem dados de cliente</span></footer>
</article>
<article className="folha" data-i="2">
  <header><h3>Dashboard com a evolução mensal</h3><p>Platinum.</p></header>
  <dl><div><dt>Sobrou</dt><dd>Resultado do mês, com as despesas.</dd></div><div><dt>Para se pagar</dt><dd>Quanto ainda falta vender no mês para pagar as contas.</dd></div><div><dt>Próximas ações</dt><dd>Responsável, prazo, situação e efeito.</dd></div></dl>
  <footer><span>O negócio inteiro, mês a mês.</span><span>Modelo ilustrativo, sem dados de cliente</span></footer>
</article></div>
 </div>
</section>

<section className="sua-parte" aria-labelledby="t-parte">
 <div className="palco">
  <figure><picture><source media="(max-width:860px)" srcSet="/images/v2/parte-9x16.webp" /><img src="/images/v2/parte-16x9.webp" alt="Mãos fotografando uma nota de fornecedor com o celular" loading="lazy" /></picture></figure>
  <div className="parte-txt">
   <h2 id="t-parte">Sua parte são quatro coisas.</h2>
   <ol><li>Mandar as notas pelo WhatsApp.</li><li>Enviar o relatório de vendas do seu sistema (no Platinum, também as despesas do mês).</li><li>Contar o estoque principal.</li><li>Decidir e executar os ajustes.</li></ol>
  </div>
 </div>
</section>

<section className="quem" aria-labelledby="t-quem">
 <h2 id="t-quem" className="oculto">Para quem</h2>
 <p className="palavras" data-chips><span className="par">Cafeterias <i><img src="/images/v2/cafeterias.webp" alt="" loading="lazy" /></i>,</span> <span className="par">bistrôs <i><img src="/images/v2/bistros.webp" alt="" loading="lazy" /></i>,</span> padarias <span className="par">artesanais <i><img src="/images/v2/cardapio.webp" alt="" loading="lazy" /></i></span> e <span className="par">confeitarias <i><img src="/images/v2/confeitarias.webp" alt="" loading="lazy" /></i>.</span></p>
 <p className="piso">Com loja física e faturamento a partir de R$&nbsp;60&nbsp;mil por mês.</p>
 <p className="contraste" data-rise>Um programa espera você alimentar. O contador olha o fiscal. O BPO organiza o caixa. Nós olhamos o que sobra em cada item e o que fazer com isso.</p>
</section>

<section className="planos" id="planos" aria-labelledby="t-planos">
 <p className="dentro">Montar essa rotina dentro de casa exige contratar alguém com domínio de custos e DRE — assumindo salário, encargos, treinamento e o risco de perder o histórico se a pessoa sair — ou parar sua operação para fazer você mesmo. No Método Estrato, você contrata só a inteligência de margem, sem vínculo trabalhista e sem taxa de implantação.</p>
 <h2 id="t-planos" data-rise>Dois planos. Muda a profundidade.</h2>
 <p className="sub">O Prime chega ao item. O Platinum segue até o mês e a decisão.</p>
 <div className="grade">
<article className="plano prime">
  <header><h3>Estrato Prime</h3><p>Para acertar o cardápio.</p><p className="preco"><b>R$ 1.497</b> por mês, por loja</p></header>
  <div className="nivel"><h4>1. Cardápio</h4><ul><li>Ficha e custo de cada item, sem limite</li><li>Custos atualizados pelas notas, toda semana</li><li>Aviso nosso quando a margem de um item cair</li></ul></div><div className="nivel"><h4>2. Estoque</h4><ul><li>Contagem mensal, previsto x real e perdas</li></ul></div><div className="nivel vazio"><h4>3. Resultado</h4><p>O Prime termina na camada 2.</p></div><div className="nivel vazio"><h4>4. Direção</h4><p>O Prime termina na camada 2.</p></div>
  <div className="nivel comum"><ul><li>3 ajustes até o 5º dia útil</li><li><b>1 reunião mensal</b></li></ul></div>
  <div className="plano-cta"><Cta className="btn" origem="oferta-prime">Quero meu Raio-X de Margem</Cta></div>
</article>
<article className="plano platinum">
  <header><h3>Estrato Platinum</h3><p>Para dirigir o negócio.</p><p className="preco"><b>R$ 2.997</b> por mês, por loja</p></header>
  <div className="nivel"><h4>1. Cardápio</h4><ul><li>Ficha e custo de cada item, sem limite</li><li>Custos atualizados pelas notas, toda semana</li><li>Aviso nosso quando a margem de um item cair</li></ul></div><div className="nivel"><h4>2. Estoque</h4><ul><li>Contagem mensal, previsto x real e perdas</li></ul></div><div className="nivel"><h4>3. Resultado</h4><ul><li>Resultado do mês e despesas</li><li>Quanto a loja precisa vender para se pagar</li><li>CMV e equipe sobre as vendas</li><li>Teto de compras do mês</li><li>Margem por canal: balcão, delivery e taxas de cartão</li><li>Dashboard com a evolução mensal</li><li>Projeção de 60 dias no relatório, após 3 meses de histórico</li></ul></div><div className="nivel"><h4>4. Direção</h4><ul><li>Metas do mês</li><li>Plano de ação: responsável, prazo, feito e efeito</li><li>Engenharia de cardápio todo mês</li><li>Ficha de produção para a equipe</li><li>Preço de lançamento para itens novos</li><li>Até 1 simulação de preços por mês</li></ul></div>
  <div className="nivel comum"><ul><li>3 ajustes até o 5º dia útil</li><li><b>2 reuniões mensais</b></li></ul></div>
  <div className="plano-cta"><Cta className="btn" origem="oferta-platinum">Quero meu Raio-X de Margem</Cta></div>
</article></div>
 <p className="letra">Planos para uma loja. Loja adicional sob proposta. O aviso de margem é enviado por nós, por mensagem; não é automático. Não inclui contabilidade, impostos, pagamentos, acesso a banco, compras em seu nome nem visitas.</p>
 <div className="saida">
  <p className="frase" data-rise>Fique pelo que recebe todo mês. Para sair, é um botão.</p>
  <ul><li>Sem taxa de implantação e sem fidelidade.</li><li>Mensalidade paga antes. Começamos com o pagamento confirmado.</li><li>Cancelou, não há novas cobranças. O mês pago segue até o fim.</li></ul>
 </div>
</section>


    </>
  );
}
