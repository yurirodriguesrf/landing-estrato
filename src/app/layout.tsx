import type { Metadata } from "next";
import { DM_Serif_Display, Manrope, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import CustomCursor from "./components/CustomCursor";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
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
      className={`${dmSerifDisplay.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#0B0C0D" />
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
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
