const ETAPAS = [
  ["Começar", "Após o pagamento", "Pagamento confirmado, a operação começa. Você envia cardápio, notas, receitas e relatório de vendas."],
  ["Mapear", "Até 90 dias", "Montamos as fichas pelos itens que mais vendem. O restante do cardápio entra em etapas."],
  ["Medir", "Todo mês", "Você envia as notas no WhatsApp e conta o estoque principal. Comparamos o previsto com o real."],
  ["Corrigir", "Todo mês", "Até o dia 5, você recebe 3 ajustes por ordem de prioridade. No Platinum, eles viram plano de ação acompanhado."],
];

export default function ComoFunciona() {
  return (
    <section className="etapas" id="como-funciona" aria-labelledby="t-etapas">
      <h2 id="t-etapas" data-rise="">Do pagamento ao primeiro ajuste.</h2>
      <ol>
        {ETAPAS.map(([nome, quando, texto]) => (
          <li key={nome}>
            <span>{quando}</span>
            <h3>{nome}</h3>
            <p>{texto}</p>
          </li>
        ))}
      </ol>
      <p className="etapas-nota">
        O que fica com você: enviar notas e relatório de vendas, contar o estoque principal (duas vezes no primeiro mês,
        depois uma) e decidir os ajustes.
      </p>
    </section>
  );
}
