"use client";

import { useState, useEffect, useCallback } from "react";
import Modal from "./Modal";
import {
  WHATSAPP_RAIO_X_URL,
  buildWhatsAppUrl,
  openRaioXModal,
  trackRaioXLead,
} from "./contato";

interface ItemCardapio {
  nome: string;
  precoVenda: string;
  origemItem: "Produção própria" | "Revenda (comprado pronto)";
  baseCusto: string;
}

const FAIXAS_FATURAMENTO = [
  "Até R$ 30 mil/mês",
  "R$ 30 mil a R$ 60 mil/mês",
  "R$ 60 mil a R$ 120 mil/mês",
  "Acima de R$ 120 mil/mês",
];

// Aceita "16", "16,50", "16.50", "1.200,00" e o mesmo com "R$" na frente.
function lerPreco(texto: string): string | null {
  const limpo = texto.replace(/^\s*R\$\s*/i, "").trim();
  if (!/^([1-9]\d{0,2}(\.\d{3})+(,\d{1,2})?|\d+([.,]\d{1,2})?)$/.test(limpo)) return null;
  if (!/[1-9]/.test(limpo)) return null;
  return limpo.replace(/\.(\d{1,2})$/, ",$1"); // 9.50 -> 9,50
}

const ITEM_VAZIO: ItemCardapio = {
  nome: "",
  precoVenda: "",
  origemItem: "Produção própria",
  baseCusto: "",
};

export default function RaioXModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [origemCta, setOrigemCta] = useState("cta");
  const [etapa, setEtapa] = useState<1 | 2 | 3>(1);

  const [responsavel, setResponsavel] = useState("");
  const [cafeteriaCidade, setCafeteriaCidade] = useState("");
  const [faturamento, setFaturamento] = useState("");
  const [precoKgCafe, setPrecoKgCafe] = useState("");
  const [precoLitroLeite, setPrecoLitroLeite] = useState("");

  const [itens, setItens] = useState<[ItemCardapio, ItemCardapio, ItemCardapio]>([
    { ...ITEM_VAZIO },
    { ...ITEM_VAZIO },
    { ...ITEM_VAZIO },
  ]);
  const [urlFinal, setUrlFinal] = useState(WHATSAPP_RAIO_X_URL);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ origem?: string }>;
      setOrigemCta(custom.detail?.origem ?? "cta");
      setErro("");
      setIsOpen(true);
    };
    window.addEventListener("estrato:open-raiox", handler);
    // Link direto (bio do Instagram): /raio-x abre o formulário ao carregar.
    if (window.location.pathname.replace(/\/$/, "") === "/raio-x") {
      openRaioXModal("link_direto");
    }
    return () => window.removeEventListener("estrato:open-raiox", handler);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    // Reabrir depois da tela final volta ao início, com os dados preservados.
    setEtapa((e) => (e === 3 ? 1 : e));
  }, []);

  const atualizarItem = (
    idx: 0 | 1 | 2,
    campo: keyof ItemCardapio,
    valor: string
  ) => {
    setItens((prev) => {
      const copia: [ItemCardapio, ItemCardapio, ItemCardapio] = [
        { ...prev[0] },
        { ...prev[1] },
        { ...prev[2] },
      ];
      copia[idx] = { ...copia[idx], [campo]: valor };
      return copia;
    });
  };

  const avancarParaItens = (e: React.FormEvent) => {
    e.preventDefault();
    if (!responsavel.trim() || !cafeteriaCidade.trim()) {
      setErro("Preencha seu nome, o nome do negócio e a cidade para continuar.");
      return;
    }
    if (
      (precoKgCafe.trim() && !lerPreco(precoKgCafe)) ||
      (precoLitroLeite.trim() && !lerPreco(precoLitroLeite))
    ) {
      setErro("Café e leite: informe só o valor, como 95,00, ou deixe em branco.");
      return;
    }
    setErro("");
    setEtapa(2);
  };

  const concluirEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    for (const [i, it] of itens.entries()) {
      const temNome = it.nome.trim() !== "";
      const temPreco = it.precoVenda.trim() !== "";
      if (i > 0 && !temNome && !temPreco && !it.baseCusto.trim()) continue;
      if (!temNome) {
        setErro(`Item ${i + 1}: informe o nome do produto.`);
        return;
      }
      if (!lerPreco(it.precoVenda)) {
        setErro(`Item ${i + 1}: informe o preço do cardápio em números, como 16,00.`);
        return;
      }
    }
    setErro("");

    const linhasItens = itens
      .map((it, i) => {
        if (!it.nome.trim()) return `ITEM ${i + 1}: (não informado)`;
        const base = it.baseCusto.trim() ? it.baseCusto.trim() : "a levantar ao vivo";
        return `ITEM ${i + 1}: ${it.nome.trim()} | Venda: R$ ${lerPreco(it.precoVenda)} | ${it.origemItem} | Base: ${base}`;
      })
      .join("\n");

    const cafeTxt = precoKgCafe.trim() ? `R$ ${lerPreco(precoKgCafe)}/kg` : "não informado";
    const leiteTxt = precoLitroLeite.trim() ? `R$ ${lerPreco(precoLitroLeite)}/L` : "não informado";

    const mensagem = [
      "Olá! Quero agendar meu Raio-X de Margem.",
      "",
      "--- FICHA RAIO-X DE MARGEM ---",
      `Responsável: ${responsavel.trim()}`,
      `Negócio / Cidade: ${cafeteriaCidade.trim()}`,
      `Faturamento mensal: ${faturamento || "não informado"}`,
      `Insumos-base: Café ${cafeTxt} | Leite ${leiteTxt}`,
      "",
      linhasItens,
    ].join("\n");

    const url = buildWhatsAppUrl(mensagem);
    setUrlFinal(url);
    trackRaioXLead(origemCta);
    setEtapa(3);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputCls =
    "w-full min-h-11 px-3.5 py-2.5 rounded-[2px] bg-obsidian-card border border-hairline-dark text-on-dark text-sm placeholder:text-on-dark-muted/50 focus:border-accent-dark focus:outline-none";

  return (
    <Modal
      id="modal-raiox"
      title="Raio-X de Margem (20 min, gratuito)"
      subtitle={
        etapa === 1
          ? "Etapa 1 de 2 · Dados rápidos do seu negócio"
          : etapa === 2
            ? "Etapa 2 de 2 · Os 3 itens que mais vendem no balcão"
            : "Falta um passo: enviar no WhatsApp"
      }
      eyebrow="Pré-análise · 3 itens do cardápio"
      isOpen={isOpen}
      scrollKey={etapa}
      onClose={close}
    >
      {etapa === 1 && (
        <form onSubmit={avancarParaItens} className="flex flex-col gap-4">
          <p className="text-on-dark-muted text-sm m-0">
            Preencha em 1 minuto para adiantarmos a conta dos seus 3 itens antes da conversa ao vivo.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rx-nome"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-on-dark mb-1.5"
              >
                Seu nome *
              </label>
              <input
                id="rx-nome"
                type="text"
                required
                value={responsavel}
                onChange={(e) => setResponsavel(e.target.value)}
                placeholder="Ex.: Mariana Silva"
                className={inputCls}
              />
            </div>

            <div>
              <label
                htmlFor="rx-cafeteria"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-on-dark mb-1.5"
              >
                Negócio e cidade *
              </label>
              <input
                id="rx-cafeteria"
                type="text"
                required
                value={cafeteriaCidade}
                onChange={(e) => setCafeteriaCidade(e.target.value)}
                placeholder="Ex.: Café do Largo — São Paulo"
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="rx-faturamento"
              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-on-dark mb-1.5"
            >
              Faixa de faturamento mensal
            </label>
            <select
              id="rx-faturamento"
              value={faturamento}
              onChange={(e) => setFaturamento(e.target.value)}
              className={inputCls}
            >
              <option value="">Selecione</option>
              {FAIXAS_FATURAMENTO.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-2 border-t border-hairline-dark">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-accent-dark mb-2.5">
              Âncoras rápidas de insumo (opcional — melhora a precisão das bebidas)
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="rx-cafe"
                  className="block text-xs text-on-dark-muted mb-1"
                >
                  Quanto paga no kg do café em grão (R$)
                </label>
                <input
                  id="rx-cafe"
                  type="text"
                  inputMode="decimal"
                  value={precoKgCafe}
                  onChange={(e) => setPrecoKgCafe(e.target.value)}
                  placeholder="Ex.: 95,00"
                  className={inputCls}
                />
              </div>
              <div>
                <label
                  htmlFor="rx-leite"
                  className="block text-xs text-on-dark-muted mb-1"
                >
                  Quanto paga no litro do leite (R$)
                </label>
                <input
                  id="rx-leite"
                  type="text"
                  inputMode="decimal"
                  value={precoLitroLeite}
                  onChange={(e) => setPrecoLitroLeite(e.target.value)}
                  placeholder="Ex.: 5,80"
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          {erro && <p role="alert" className="text-accent-dark text-xs m-0">{erro}</p>}

          <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-hairline-dark">
            <a
              href={WHATSAPP_RAIO_X_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackRaioXLead(`${origemCta}_direto`)}
              className="text-xs text-on-dark-muted underline underline-offset-4 hover:text-on-dark"
            >
              Prefiro agendar direto no WhatsApp →
            </a>

            <button
              type="submit"
              className="btn-editorial btn-editorial--dark cursor-pointer !min-w-0 !gap-4"
            >
              <span>Informar os 3 itens</span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </form>
      )}

      {etapa === 2 && (
        <form onSubmit={concluirEnvio} className="flex flex-col gap-5">
          <p className="text-on-dark-muted text-sm m-0">
            Escolha os 3 itens que mais saem no balcão. Se não souber as medidas exatas de cabeça, anote o que lembrar — refinamos juntos nos 20 minutos ao vivo.
          </p>

          {([0, 1, 2] as const).map((idx) => {
            const item = itens[idx];
            return (
              <div
                key={idx}
                className="p-4 rounded-[2px] border border-hairline-dark bg-obsidian-card/70 flex flex-col gap-3"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-dark m-0">
                  Item 0{idx + 1} {idx === 0 ? "*" : "(opcional)"}
                </p>

                <div className="grid sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-7">
                    <label
                      htmlFor={`rx-item-nome-${idx}`}
                      className="block text-xs text-on-dark-muted mb-1"
                    >
                      Produto e tamanho
                    </label>
                    <input
                      id={`rx-item-nome-${idx}`}
                      type="text"
                      required={idx === 0}
                      value={item.nome}
                      onChange={(e) => atualizarItem(idx, "nome", e.target.value)}
                      placeholder={
                        idx === 0
                          ? "Ex.: Latte 240ml"
                          : idx === 1
                            ? "Ex.: Pão de queijo"
                            : "Ex.: Fatia de bolo de cenoura"
                      }
                      className={inputCls}
                    />
                  </div>

                  <div className="sm:col-span-5">
                    <label
                      htmlFor={`rx-item-preco-${idx}`}
                      className="block text-xs text-on-dark-muted mb-1"
                    >
                      Preço no cardápio (R$)
                    </label>
                    <input
                      id={`rx-item-preco-${idx}`}
                      type="text"
                      inputMode="decimal"
                      required={idx === 0}
                      value={item.precoVenda}
                      onChange={(e) =>
                        atualizarItem(idx, "precoVenda", e.target.value)
                      }
                      placeholder={idx === 0 ? "16,00" : idx === 1 ? "9,50" : "18,00"}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-5">
                    <label
                      htmlFor={`rx-item-origem-${idx}`}
                      className="block text-xs text-on-dark-muted mb-1"
                    >
                      Origem do item
                    </label>
                    <select
                      id={`rx-item-origem-${idx}`}
                      value={item.origemItem}
                      onChange={(e) =>
                        atualizarItem(
                          idx,
                          "origemItem",
                          e.target.value as ItemCardapio["origemItem"]
                        )
                      }
                      className={inputCls}
                    >
                      <option value="Produção própria">Produção própria</option>
                      <option value="Revenda (comprado pronto)">
                        Revenda (comprado pronto)
                      </option>
                    </select>
                  </div>

                  <div className="sm:col-span-7">
                    <label
                      htmlFor={`rx-item-base-${idx}`}
                      className="block text-xs text-on-dark-muted mb-1"
                    >
                      {item.origemItem === "Produção própria"
                        ? "Ingredientes principais / medidas aproximadas"
                        : "Quanto paga na unidade comprada (R$)"}
                    </label>
                    <input
                      id={`rx-item-base-${idx}`}
                      type="text"
                      value={item.baseCusto}
                      onChange={(e) =>
                        atualizarItem(idx, "baseCusto", e.target.value)
                      }
                      placeholder={
                        item.origemItem === "Produção própria"
                          ? "Ex.: 18g café + 200ml leite"
                          : "Ex.: R$ 3,90 por unidade"
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {erro && <p role="alert" className="text-accent-dark text-xs m-0">{erro}</p>}

          <div className="pt-3 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 border-t border-hairline-dark">
            <button
              type="button"
              onClick={() => {
                setErro("");
                setEtapa(1);
              }}
              className="min-h-11 text-xs font-mono uppercase tracking-[0.08em] text-on-dark-muted hover:text-on-dark bg-transparent border-0 cursor-pointer text-left"
            >
              ← Voltar para etapa 1
            </button>

            <button
              type="submit"
              className="btn-editorial btn-editorial--dark cursor-pointer !min-w-0 !gap-4"
            >
              <span>Enviar para análise no WhatsApp</span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </form>
      )}

      {etapa === 3 && (
        <div className="flex flex-col gap-5 py-2">
          <p className="text-on-dark text-base m-0">
            Sua ficha está pronta, mas <strong>ainda não chegou até nós</strong>. Toque em <strong>Enviar</strong> na conversa do WhatsApp para pedir seus 20 minutos gratuitos.
          </p>
          <p className="text-on-dark-muted text-sm m-0">
            Se o WhatsApp não abriu, toque no botão abaixo:
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={urlFinal}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial btn-editorial--dark w-full sm:w-auto !min-w-0 !whitespace-normal !px-4"
            >
              <span>Abrir WhatsApp com minha ficha</span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
            <button
              type="button"
              onClick={() => setEtapa(2)}
              className="min-h-11 text-xs font-mono uppercase tracking-[0.08em] text-on-dark-muted hover:text-on-dark bg-transparent border-0 cursor-pointer"
            >
              Editar itens
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
