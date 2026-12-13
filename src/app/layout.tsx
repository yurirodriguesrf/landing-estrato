import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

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

export const viewport: Viewport = {
  themeColor: "#F5F2EC",
};

export const metadata: Metadata = {
  title: "Método Estrato — Arquitetura de Lucro para Cafeterias e Confeitarias",
  description:
    "A equipe Método Estrato constrói suas fichas técnicas da Curva A, monitora o CMV real e entrega decisões prontas todo mês com a Estela. Você cuida do balcão e só fecha o caixa em 3 minutos.",
  robots: { index: true, follow: true },
  metadataBase: new URL("https://assine.metodoestrato.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Método Estrato — Arquitetura de Lucro para Cafeterias e Confeitarias",
    description:
      "A equipe cuida do seu lucro. Você cuida do balcão. Fichas técnicas da Curva A, CMV vivo e direção mensal sob medida.",
    type: "website",
    url: "https://assine.metodoestrato.com",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Método Estrato — Arquitetura de Lucro para Cafeterias e Confeitarias",
      },
    ],
    locale: "pt_BR",
    siteName: "Método Estrato",
  },
  twitter: {
    card: "summary_large_image",
    title: "Método Estrato — Arquitetura de Lucro para Cafeterias e Confeitarias",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Arquitetura de Lucro — Método Estrato",
              serviceType: "Controladoria de margem, engenharia de cardápio e gestão de CMV",
              description:
                "Serviço de Arquitetura de Lucro para cafeterias de especialidade, confeitarias, padarias de fermentação natural e bistrôs: fichas técnicas da Curva A, monitoramento vivo de CMV e laudo mensal executivo com a Estela.",
              url: "https://assine.metodoestrato.com",
              areaServed: "BR",
              provider: {
                "@type": "Organization",
                name: "Método Estrato — Silverback Media Co.",
                founder: {
                  "@type": "Person",
                  name: "Yuri Rodrigues",
                },
              },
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
          {/* eslint-disable-next-line @next/next/no-img-element */}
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
