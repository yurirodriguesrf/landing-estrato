"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WHATSAPP_DIAGNOSTICO_URL, APP_CRIAR_CONTA_URL } from "./contato";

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

// O que a equipe entrega na Controladoria de Margem
const features = [
  "Fichas técnicas dos produtos mais vendidos (Curva A), montadas pela equipe",
  "CMV real por produto, acompanhado todo mês",
  "Laudo mensal de margem com o que ajustar",
  "Painel com DRE e despesas sempre à mão",
  "Alertas automáticos de variação de custo",
  "Insights semanais da Estela por e-mail",
  "Atendimento direto com a equipe pelo WhatsApp",
  "Sua parte: fechamento do dia em cerca de 3 minutos",
];

export default function PlanosSection() {
  return (
    <section className="py-14 md:py-24" id="planos">
      <div className="max-w-6xl mx-auto px-6">
        {/* Como começa */}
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
              Primeiro o diagnóstico. Depois a proposta.
            </CardTitle>
            <CardDescription
              className="text-sm leading-relaxed max-w-sm"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Tudo começa com uma conversa pelo WhatsApp: você conta como a sua operação funciona e a equipe entende onde a margem pode estar escapando. Só depois disso chega a proposta, com valor e condições definidos em contrato.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap justify-center gap-4 pt-2">
            {["Diagnóstico antes da proposta", "Proposta sob medida", "Condições em contrato", "Dados protegidos — LGPD"].map((item) => (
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
          Contrate o resultado, não mais uma ferramenta.
        </h2>
        <p
          className="text-[#F2F0E9]/60 text-center mb-10 text-base"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Na Controladoria de Margem, a equipe Método Estrato faz o trabalho técnico e você recebe o laudo pronto. O valor depende do tamanho da sua operação e é definido depois do diagnóstico.
        </p>

        {/* Card único */}
        <div className="max-w-md mx-auto">
          <Card className="flex flex-col relative border-[#C16B45]">
            <CardHeader className="pb-3">
              <CardTitle
                className="text-lg"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Controladoria de Margem
              </CardTitle>
              <div
                className="text-[#F2F0E9] text-2xl font-bold"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Proposta após diagnóstico
              </div>
              <CardDescription style={{ fontFamily: "var(--font-sans)" }}>
                A equipe cuida da sua margem. Você cuida do balcão.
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
                  href={WHATSAPP_DIAGNOSTICO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Quero um diagnóstico →
                </a>
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Plataforma no modo faça você mesmo */}
        <div className="max-w-md mx-auto mt-8 text-center bg-[#15171A] border border-[#262B2E] rounded-xl p-7">
          <h3
            className="text-[#F2F0E9] font-semibold text-base mb-2"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Prefere fazer tudo por conta própria?
          </h3>
          <p
            className="text-[#F2F0E9]/60 text-sm leading-relaxed mb-5"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            A plataforma também está disponível no modo faça você mesmo: você cadastra as fichas técnicas e acompanha os números sozinho, sem a equipe.
          </p>
          <a
            href={APP_CRIAR_CONTA_URL}
            className="inline-block border border-[#C16B45] text-[#C16B45] text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-[#C16B45]/10 transition-colors no-underline"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Assinar só a plataforma
          </a>
        </div>

        <p
          className="text-center text-[#F2F0E9]/60 text-xs mt-8"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Diagnóstico pelo WhatsApp · Proposta sob medida · Condições em contrato
        </p>
      </div>
    </section>
  );
}
