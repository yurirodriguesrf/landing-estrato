"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className="w-4 h-4 flex-shrink-0 text-[#C16B45] mt-0.5"
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

const features = [
  "Dashboard financeiro completo (DRE e Despesas)",
  "CMV real por produto, sempre atualizado",
  "Fichas técnicas e produtos ilimitados",
  "Laudo mensal da Estela (IA)",
  "Insights semanais por e-mail",
  "Alertas automáticos de variação de custo",
  "Fechamento diário em 3 minutos",
  "Até 3 usuários",
];

export default function PlanosSection() {
  const [modo, setModo] = useState<"mensal" | "anual">("mensal");

  return (
    <section className="py-14 md:py-24" id="planos">
      <div className="max-w-6xl mx-auto px-6">
        {/* Garantia */}
        <Card className="mb-16 max-w-2xl mx-auto text-center">
          <CardHeader className="items-center pb-2">
            <div
              className="w-12 h-12 rounded-full border-2 border-[#C16B45] flex items-center justify-center mb-2 text-[#C16B45]"
              aria-hidden="true"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2l8 3v6c0 5-3.4 8.4-8 11-4.6-2.6-8-6-8-11V5l8-3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <CardTitle
              className="text-2xl"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Comece sem risco.
            </CardTitle>
            <CardDescription
              className="text-sm leading-relaxed max-w-sm"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Você só assina se enxergar valor real na operação do seu negócio. Sem burocracia para sair, sem multa, sem letra miúda.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap justify-center gap-4 pt-2">
            {["14 dias grátis", "Sem cartão de crédito", "Cancele quando quiser", "Pagamento seguro via Asaas"].map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 text-[#F2F0E9]/70 text-sm"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <CheckIcon />
                {item}
              </span>
            ))}
          </CardContent>
        </Card>

        <h2
          className="text-[#F2F0E9] text-3xl md:text-4xl text-center mb-3"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Escolha sua camada de entrada.
        </h2>
        <p
          className="text-[#F2F0E9]/60 text-center mb-10 text-base"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Acesso completo a todas as camadas e à Estela desde o primeiro dia. Escolha entre mensal ou anual com desconto.
        </p>

        {/* Toggle */}
        <div className="flex justify-center mb-10">
          <div className="flex bg-[#272A2E] border border-[#2E3237] rounded-full p-1 gap-1">
            <button
              onClick={() => setModo("mensal")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${
                modo === "mensal"
                  ? "bg-[#C16B45] text-white"
                  : "text-[#F2F0E9]/60 hover:text-[#F2F0E9]"
              }`}
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Mensal
            </button>
            <button
              onClick={() => setModo("anual")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${
                modo === "anual"
                  ? "bg-[#C16B45] text-white"
                  : "text-[#F2F0E9]/60 hover:text-[#F2F0E9]"
              }`}
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Anual
            </button>
          </div>
        </div>

        <p
          className="text-[#F2F0E9]/60 text-center mb-10 text-sm max-w-xl mx-auto leading-relaxed"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Ferramentas isoladas de ficha técnica custam entre R$ 15 e R$ 80 por mês — e param na precificação. O Método Estrato cobre operacional, financeiro, resultado e crescimento em uma estrutura integrada, com a Estela analisando tudo junto. O preço reflete isso.
        </p>

        {/* Card único */}
        <div className="max-w-md mx-auto">
          <Card className="flex flex-col relative border-[#C16B45]">
            {modo === "anual" && (
              <span
                className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C16B45] text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider whitespace-nowrap"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Economize R$ 600 no ano
              </span>
            )}
            <CardHeader className="pb-3">
              <CardTitle
                className="text-lg"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Método Estrato
              </CardTitle>
              <div
                className="text-[#F2F0E9] text-2xl font-bold tabular-nums"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {modo === "mensal" ? (
                  <>R$ <span className="text-3xl">197</span>/mês</>
                ) : (
                  <>12x de R$ <span className="text-3xl">147</span></>
                )}
              </div>
              <CardDescription style={{ fontFamily: "var(--font-sans)" }}>
                Todas as camadas. A Estela em campo. Sem planos confusos.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="flex flex-col gap-2.5">
                {features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-[#F2F0E9]/70 text-sm"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    <CheckIcon />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="default" className="w-full" asChild>
                <a
                  href="https://metodoestrato.com/criar-conta"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Começar 14 dias grátis →
                </a>
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Consultoria */}
        <div className="max-w-md mx-auto mt-8 text-center bg-[#272A2E] border border-[#2E3237] rounded-xl p-7">
          <h3
            className="text-[#F2F0E9] font-semibold text-base mb-2"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Quer um olhar técnico no seu negócio?
          </h3>
          <p
            className="text-[#F2F0E9]/60 text-sm leading-relaxed mb-5"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Para quem já fatura bem e quer análise especializada diretamente nos números da sua operação. A consultoria estratégica é vendida separadamente.
          </p>
          <a
            href="https://wa.me/5521920235398"
            target="_blank"
            rel="noopener"
            className="inline-block border border-[#C16B45] text-[#C16B45] text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-[#C16B45]/10 transition-colors no-underline"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Falar sobre consultoria
          </a>
        </div>

        <p
          className="text-center text-[#F2F0E9]/40 text-xs mt-8"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          14 dias de avaliação gratuita · Sem cartão de crédito · Cancele quando quiser
        </p>
      </div>
    </section>
  );
}
