export default function CtaFinalSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#C16B4520_0%,_transparent_70%)] pointer-events-none" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative">
        <h2 className="font-serif text-4xl md:text-5xl text-[#F2F0E9] mb-5 reveal">
          Construa a base.<br />Controle o resultado.<br />Cresça com estratégia.
        </h2>
        <p className="text-[#8B8A85] text-lg mb-8 reveal reveal-d1">
          14 dias grátis. Sem cartão. Sem planilha. Sem fim de mês surpresa.
        </p>
        <a
          href="https://metodoestrato.com/criar-conta"
          className="inline-flex items-center px-8 py-4 rounded bg-[#C16B45] hover:bg-[#A85A37] text-white font-semibold text-base transition-colors reveal reveal-d2"
        >
          Começar agora →
        </a>
      </div>
    </section>
  );
}
