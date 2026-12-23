import Reveal from "./RevealWrapper";

const CONDICOES = [
  "Sem taxa de implantação.",
  "Mensalidade paga antes, por Pix ou cartão. A operação começa com o pagamento confirmado.",
  "Sem plano anual, sem fidelidade e sem multa.",
  "Cancele pelo botão no sistema: não há novas cobranças.",
  "O mês já pago segue até o fim, sem devolução proporcional.",
  "Seus dados ficam guardados por 30 dias após o fim do acesso.",
];

export default function ManifestoSection() {
  return (
    <section
      id="sem-fidelidade"
      data-layer="SEM FIDELIDADE"
      aria-labelledby="sem-fidelidade-titulo"
      className="relative overflow-hidden bg-paper hairline-top"
    >
      <div className="arch-shell py-24 md:py-36">
        <Reveal className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <h2 id="sem-fidelidade-titulo" className="eyebrow text-accent m-0">
              Sem fidelidade
            </h2>
          </div>

          <div className="lg:col-span-9">
            <p className="m-0 mb-8 font-serif text-[clamp(1.65rem,3.6vw,2.75rem)] leading-[1.2] tracking-[-0.018em] text-ink max-w-[32ch]">
              Fique pelo que recebe todo mês. Para sair, é um botão.
            </p>
            <ul className="list-none p-0 m-0 grid sm:grid-cols-2 gap-x-10">
              {CONDICOES.map((c) => (
                <li key={c} className="py-3 border-t border-hairline text-[0.95rem] text-ink-muted leading-relaxed">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
