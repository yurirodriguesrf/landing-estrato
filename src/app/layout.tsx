import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

const titulos = localFont({
  src: "./fonts/InstrumentSans.woff2",
  weight: "400 700",
  variable: "--font-titulo",
  display: "swap",
});

const corpo = localFont({
  src: "./fonts/DMSans-Variable.woff2",
  weight: "100 1000",
  variable: "--font-corpo",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1F2124",
};

const SEO_TITLE = "Método Estrato | Inteligência de Gestão";
const SEO_DESCRIPTION =
  "Inteligência de Gestão para cafeterias, bistrôs, padarias artesanais e confeitarias: margem e CMV com custos atualizados toda semana e ajustes todo mês. Raio-X gratuito com 3 itens do seu cardápio.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  robots: { index: true, follow: true },
  verification: { google: "7fwCO7PVDvhSzc41bi8Q9E2Sv8i7gmCut-vPCiUGbMc" },
  metadataBase: new URL("https://assine.metodoestrato.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    type: "website",
    url: "https://assine.metodoestrato.com",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: SEO_TITLE,
      },
    ],
    locale: "pt_BR",
    siteName: "Método Estrato",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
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
      className={`${titulos.variable} ${corpo.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: SEO_TITLE,
              serviceType: "Acompanhamento mensal de margem para cafeterias, bistrôs, padarias e confeitarias",
              description: SEO_DESCRIPTION,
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
