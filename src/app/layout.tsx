import type { Metadata } from "next";
import { DM_Serif_Display, Manrope, JetBrains_Mono } from "next/font/google";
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
  title: "Método Estrato — Gestão em Camadas para Cafeterias e Negócios de Alimentação",
  description:
    "Sistema de inteligência de gestão para cafeterias, bistrôs, docerias e padarias artesanais. Quatro camadas — do operacional ao crescimento — para decisões com dado, não com impressão. 14 dias grátis, sem cartão.",
  robots: { index: true, follow: true },
  metadataBase: new URL("https://assine.metodoestrato.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Método Estrato — Gestão em Camadas para Cafeterias",
    description:
      "Sem planilha. Sem feeling. Sem fim de mês surpresa. Sistema de inteligência de gestão com IA para o seu café.",
    type: "website",
    url: "https://assine.metodoestrato.com",
    images: [{ url: "/og-image.png" }],
    locale: "pt_BR",
    siteName: "Método Estrato",
  },
  twitter: {
    card: "summary_large_image",
    title: "Método Estrato — Gestão em Camadas para Cafeterias",
    description: "Sem planilha. Sem feeling. Sem fim de mês surpresa.",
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
        <meta name="theme-color" content="#1F2124" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Método Estrato",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description:
                "Sistema de gestão em camadas para cafeterias, docerias, padarias artesanais e bistrôs — controle operacional, financeiro, resultado e crescimento com apoio de inteligência artificial.",
              url: "https://assine.metodoestrato.com",
              offers: [
                { "@type": "Offer", name: "Plus", price: "197.00", priceCurrency: "BRL", category: "monthly" },
                { "@type": "Offer", name: "Premium", price: "447.00", priceCurrency: "BRL", category: "monthly" },
                { "@type": "Offer", name: "Pro", price: "797.00", priceCurrency: "BRL", category: "monthly" },
                { "@type": "Offer", name: "Black", price: "1497.00", priceCurrency: "BRL", category: "monthly" },
              ],
              publisher: { "@type": "Organization", name: "Silverback Media Co." },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
