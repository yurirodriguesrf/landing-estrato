import type { Metadata } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const playfair = Playfair_Display({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Método Estrato — Controladoria de Margem para Cafeterias e Confeitarias",
  description:
    "Controladoria de Margem para cafeterias, confeitarias e padarias artesanais: a equipe Método Estrato monta as fichas técnicas, acompanha o CMV e entrega um laudo mensal de margem. Você só fecha o caixa do dia. Proposta após diagnóstico.",
  robots: { index: true, follow: true },
  metadataBase: new URL("https://assine.metodoestrato.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Método Estrato — Controladoria de Margem para Cafeterias",
    description:
      "A equipe Método Estrato cuida da margem do seu café: fichas técnicas, CMV acompanhado e laudo mensal. Você só fecha o caixa do dia.",
    type: "website",
    url: "https://assine.metodoestrato.com",
    images: [{ url: "/og-image.png" }],
    locale: "pt_BR",
    siteName: "Método Estrato",
  },
  twitter: {
    card: "summary_large_image",
    title: "Método Estrato — Controladoria de Margem para Cafeterias",
    description: "A equipe cuida da sua margem. Você cuida do balcão.",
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
              name: "Controladoria de Margem — Método Estrato",
              serviceType: "Controladoria de margem e CMV",
              description:
                "Serviço de controladoria de margem para cafeterias, confeitarias, padarias artesanais e bistrôs: a equipe Método Estrato monta as fichas técnicas, acompanha o CMV e entrega um laudo mensal de margem. Proposta após diagnóstico.",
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
