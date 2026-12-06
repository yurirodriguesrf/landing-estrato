import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

// Fontes hospedadas no próprio projeto (variáveis, só o subconjunto latino):
// sem requisição ao Google no build nem no navegador.
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-normal.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-latin.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Método Estrato — Arquitetura de Lucro para Cafeterias e Confeitarias",
  description:
    "Arquitetura de Lucro para cafeterias, confeitarias e padarias artesanais: a equipe Método Estrato constrói as fichas técnicas, acompanha o CMV real e entrega o plano mensal de decisões. Você só fecha o caixa do dia. Proposta após diagnóstico.",
  robots: { index: true, follow: true },
  metadataBase: new URL("https://assine.metodoestrato.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Método Estrato — Arquitetura de Lucro para Cafeterias",
    description:
      "A equipe Método Estrato constrói as fichas técnicas, acompanha o CMV e entrega a decisão pronta todo mês. Você só fecha o caixa do dia.",
    type: "website",
    url: "https://assine.metodoestrato.com",
    images: [{ url: "/og-image.png" }],
    locale: "pt_BR",
    siteName: "Método Estrato",
  },
  twitter: {
    card: "summary_large_image",
    title: "Método Estrato — Arquitetura de Lucro para Cafeterias",
    description: "A equipe cuida do seu lucro. Você cuida do balcão.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#F5F2EC" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Arquitetura de Lucro — Método Estrato",
              serviceType: "Arquitetura de lucro e controle de CMV",
              description:
                "Serviço de Arquitetura de Lucro para cafeterias, confeitarias, padarias artesanais e bistrôs: a equipe Método Estrato constrói as fichas técnicas, acompanha o CMV real e entrega o plano mensal de decisões. Proposta após diagnóstico.",
              url: "https://assine.metodoestrato.com",
              areaServed: "BR",
              provider: { "@type": "Organization", name: "Silverback Media Co." },
            }),
          }}
        />
      </head>
      <body>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1113121314473918');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height={1}
            width={1}
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1113121314473918&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
