"use client";

import { useState } from "react";
import { EstelaReticle } from "./BrandMarks";
import Reveal from "./RevealWrapper";

interface CenarioEstela {
  id: string;
  segmento: string;
  produto: string;
  precoVenda: string;
  desvioUnitario: number;
  volumePadrao: number;
  insumoGatilho: string;
  desvioPp: string;
  alertaTexto: string;
  composicao: { label: string; valor: string; pctBarra: number; destaque?: boolean }[];
  decisoes: string[];
}

const CENARIOS: CenarioEstela[] = [
  {
    id: "cafeteria",
    segmento: "Cafeteria",
    produto: "Cappuccino Clássico 200ml",
    precoVenda: "R$ 14,00",
    desvioUnitario: 0.4,
    volumePadrao: 55,
    insumoGatilho: "Leite integral tipo A (+11,4% na última nota)",
    desvioPp: "+2,8 pp acima da meta",
    alertaTexto:
      "A alta do leite integral somada à perda média de vaporização elevou o CMV do Cappuccino 200ml além do teto da categoria. Reajuste sugerido de R$ 0,40 ou renegociação de lote semanal.",
    composicao: [
      { label: "Insumos (grão especial + leite)", valor: "R$ 4,10", pctBarra: 29 },
      { label: "Perda técnica (purga + vaporização)", valor: "6,0%", pctBarra: 14 },
      { label: "Taxas de meios de pagamento", valor: "3,5%", pctBarra: 10 },
      { label: "Margem de contribuição auditada", valor: "31,2%", pctBarra: 64, destaque: true },
    ],
    decisoes: [
      "Ajustar o Cappuccino 200ml em +R$ 0,40 para restaurar os 34% de margem-alvo.",
      "Travar cotação quinzenal do laticínio com segundo fornecedor homologado.",
      "Destacar combo com pão de queijo artesanal no turno das 15h–18h para elevar ticket.",
    ],
  },
  {
    id: "confeitaria",
    segmento: "Confeitaria",
    produto: "Tartelette de Frutas Vermelhas",
    precoVenda: "R$ 24,00",
    desvioUnitario: 1.25,
    volumePadrao: 32,
    insumoGatilho: "Creme de leite fresco 35% & mirtilo fresco",
    desvioPp: "+5,2 pp acima da meta",
    alertaTexto:
      "As duas sub-receitas base (creme diplomata e compota) sofreram alta acumulada na semana. Cada unidade vendida ao preço atual deixa R$ 1,25 de margem na mesa.",
    composicao: [
      { label: "Sub-receitas (pâte sucrée + creme + fruta)", valor: "R$ 8,65", pctBarra: 36 },
      { label: "Quebra de vitrine & embalagem", valor: "7,5%", pctBarra: 18 },
      { label: "Taxas de meios de pagamento", valor: "3,8%", pctBarra: 11 },
      { label: "Margem de contribuição auditada", valor: "27,8%", pctBarra: 55, destaque: true },
    ],
    decisoes: [
      "Reposicionar a Tartelette para R$ 25,50 mantendo percepção de vitrine autoral.",
      "Padronizar gramatura de frutas frescas em 45g com balança de bancada.",
      "Reduzir lote de terça e quarta-feira em 15% para zerar perda de vitrine.",
    ],
  },
  {
    id: "padaria",
    segmento: "Fermentação Natural",
    produto: "Croissant Manteiga Extra",
    precoVenda: "R$ 16,00",
    desvioUnitario: 0.85,
    volumePadrao: 65,
    insumoGatilho: "Manteiga extra sem sal 84% lipídios",
    desvioPp: "+4,3 pp acima da meta",
    alertaTexto:
      "O bloco de manteiga de laminação subiu na reposição mensal. Como o Croissant puxa a abertura da manhã, o desvio silencioso de R$ 0,85 por unidade compromete o caixa do turno.",
    composicao: [
      { label: "Farinha de força + manteiga 84%", valor: "R$ 5,45", pctBarra: 34 },
      { label: "Perda de laminação & assamento", valor: "5,4%", pctBarra: 13 },
      { label: "Taxas de meios de pagamento", valor: "3,2%", pctBarra: 9 },
      { label: "Margem de contribuição auditada", valor: "29,4%", pctBarra: 59, destaque: true },
    ],
    decisoes: [
      "Atualizar Croissant clássico para R$ 17,00 e versão recheada proporcionalmente.",
      "Aproveitar aparas nobres de laminação em Bostock de amêndoas (margem de 44%).",
      "Concentrar compra mensal de manteiga antes da virada de tabela do distribuidor.",
    ],
  },
];

function formatBRL(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export default function EstelaSection() {
  const [idxCenario, setIdxCenario] = useState(0);
  const cenario = CENARIOS[idxCenario];
  const [volumeDiario, setVolumeDiario] = useState(CENARIOS[0].volumePadrao);

  const trocarCenario = (novoIdx: number) => {
    setIdxCenario(novoIdx);
    setVolumeDiario(CENARIOS[novoIdx].volumePadrao);
  };

  const impactoMensal = volumeDiario * cenario.desvioUnitario * 30;
  const impactoAnual = impactoMensal * 12;

  return (
    <section
      id="estela"
      data-layer="ESTELA"
      data-theme="dark"
      aria-labelledby="estela-titulo"
      className="bg-obsidian text-on-dark on-dark"
    >
      <div className="arch-shell py-24 md:py-[144px]">
        <Reveal className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5 mb-6">
              <EstelaReticle size={42} />
              <div>
                <p className="eyebrow text-accent-dark m-0">
                  04 · Estela · Analista de Inteligência Dedicada
                </p>
                <p className="font-mono text-[10.5px] text-on-dark-muted m-0 tracking-[0.06em]">
                  NÃO É CHATBOT · OPERA NOS BASTIDORES COM A EQUIPE
                </p>
              </div>
            </div>

            <h2
              id="estela-titulo"
              className="text-[clamp(2.2rem,4.6vw,3.85rem)] leading-[1.03] tracking-[-0.024em] m-0"
            >
              A inteligência que cruza ficha técnica e caixa{" "}
              <em className="text-accent-dark">antes do prejuízo.</em>
            </h2>
          </div>

          <p className="lg:col-span-5 text-on-dark-muted m-0">
            Você não precisa abrir um chat nem inventar perguntas. Toda semana a Estela audita seus custos reais junto com a nossa equipe e envia alertas diretos e o laudo executivo mensal.
          </p>
        </Reveal>

        {/* Folha de Dossiê Executivo Interativo */}
        <Reveal className="border border-hairline-dark rounded-[2px] bg-obsidian-card overflow-hidden">
          {/* Cabeçalho do Dossiê + Seletor de Operação */}
          <div className="px-5 sm:px-8 py-4 border-b border-hairline-dark flex flex-col md:flex-row md:items-center justify-between gap-4 bg-obsidian-elevated/60">
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-accent-dark" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-on-dark-muted">
                DOSSIÊ DEMONSTRATIVO · SELECIONE O PERFIL DA CASA
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Exemplos de entrega da Estela por segmento"
              className="flex flex-wrap gap-2"
            >
              {CENARIOS.map((c, i) => {
                const ativo = i === idxCenario;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={ativo}
                    onClick={() => trocarCenario(i)}
                    className={`min-h-10 px-3.5 py-1.5 rounded-[2px] font-mono text-[11px] uppercase tracking-[0.08em] cursor-pointer transition-colors border ${
                      ativo
                        ? "bg-accent-dark text-obsidian border-accent-dark font-medium"
                        : "bg-transparent text-on-dark-muted border-hairline-dark hover:text-on-dark"
                    }`}
                  >
                    0{i + 1} · {c.segmento}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Corpo do Dossiê: 3 colunas técnicas conectadas por hairlines */}
          <div className="grid lg:grid-cols-12">
            {/* Coluna 1: Alerta Semanal + Simulador Transparente de Vazamento */}
            <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-hairline-dark flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="eyebrow text-accent-dark">
                    01 · Alerta semanal de margem
                  </span>
                  <span className="font-mono text-[10.5px] px-2 py-0.5 border border-hairline-dark text-accent-dark tnum">
                    {cenario.desvioPp}
                  </span>
                </div>

                <p className="font-mono text-[11px] text-on-dark-muted mb-2">
                  GATILHO: {cenario.insumoGatilho}
                </p>
                <p className="text-[0.95rem] leading-relaxed text-on-dark m-0">
                  {cenario.alertaTexto}
                </p>
              </div>

              {/* Simulador transparente: mostra a conta real por trás dos números */}
              <div className="pt-6 border-t border-hairline-dark">
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <label
                    htmlFor="simulador-volume"
                    className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-dark-muted"
                  >
                    Simular volume deste item:
                  </label>
                  <span className="font-mono text-sm text-accent-dark font-medium tnum">
                    {volumeDiario} un./dia
                  </span>
                </div>

                <input
                  id="simulador-volume"
                  type="range"
                  min={15}
                  max={150}
                  step={5}
                  value={volumeDiario}
                  onChange={(e) => setVolumeDiario(Number(e.target.value))}
                  className="estrato-range mb-5"
                />

                <div className="grid grid-cols-2 gap-4 p-4 bg-obsidian rounded-[2px] border border-hairline-dark">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-on-dark-muted mb-1">
                      Margem protegida / mês
                    </span>
                    <strong className="font-serif text-2xl text-on-dark font-normal tnum">
                      {formatBRL(impactoMensal)}
                    </strong>
                  </div>
                  <div className="border-l border-hairline-dark pl-4">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-on-dark-muted mb-1">
                      Acumulado em 12 meses
                    </span>
                    <strong className="font-serif text-2xl text-accent-dark font-normal tnum">
                      {formatBRL(impactoAnual)}
                    </strong>
                  </div>
                </div>

                <p className="font-mono text-[10px] text-on-dark-muted mt-2.5 mb-0 tnum">
                  Cálculo aberto: {volumeDiario} un./dia × R${" "}
                  {cenario.desvioUnitario.toFixed(2).replace(".", ",")} de desvio × 30 dias em 1 único produto da Curva A.
                </p>
              </div>
            </div>

            {/* Coluna 2: Raio-X de Produto Curva A */}
            <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-hairline-dark flex flex-col justify-between gap-6">
              <div>
                <span className="eyebrow text-accent-dark block mb-4">
                  02 · Raio-X de produto · Curva A
                </span>
                <div className="flex items-baseline justify-between gap-3 mb-6">
                  <h3 className="font-serif text-2xl text-on-dark m-0">
                    {cenario.produto}
                  </h3>
                  <span className="font-mono text-xs text-on-dark-muted tnum shrink-0">
                    PV {cenario.precoVenda}
                  </span>
                </div>

                <dl className="m-0 flex flex-col gap-4">
                  {cenario.composicao.map(({ label, valor, pctBarra, destaque }) => (
                    <div
                      key={label}
                      className="pt-3 border-t border-hairline-dark first:border-t-0 first:pt-0"
                    >
                      <div className="flex justify-between gap-3 font-mono text-xs tnum mb-2">
                        <dt className={destaque ? "text-accent-dark" : "text-on-dark-muted"}>
                          {label}
                        </dt>
                        <dd className={`m-0 font-medium ${destaque ? "text-accent-dark" : "text-on-dark"}`}>
                          {valor}
                        </dd>
                      </div>
                      <div className="h-[3px] w-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            destaque ? "bg-accent-dark" : "bg-on-dark/55"
                          }`}
                          style={{ width: `${pctBarra}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-dark-muted m-0 pt-4 border-t border-hairline-dark">
                AUDITORIA CONTÍNUA · FICHA TÉCNICA × NOTA FISCAL
              </p>
            </div>

            {/* Coluna 3: Plano de Ação do Laudo Mensal */}
            <div className="lg:col-span-3 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <span className="eyebrow text-accent-dark block mb-4">
                  03 · Decisões do laudo mensal
                </span>
                <ol className="list-none p-0 m-0">
                  {cenario.decisoes.map((t, i) => (
                    <li
                      key={t}
                      className={`flex gap-3.5 py-3.5 text-[0.92rem] leading-relaxed ${
                        i > 0 ? "border-t border-hairline-dark" : "pt-0"
                      }`}
                    >
                      <span className="font-mono text-[11px] text-accent-dark pt-1 tnum">
                        0{i + 1}
                      </span>
                      <span className="text-on-dark">{t}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="font-mono text-[10px] text-on-dark-muted m-0 pt-4 border-t border-hairline-dark">
                Cenários demonstrativos baseados em parâmetros médios de operações artesanais.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
