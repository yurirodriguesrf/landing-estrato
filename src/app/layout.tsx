import type { Metadata } from "next";
import { DM_Serif_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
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
  robots: "index, follow",
  alternates: { canonical: "https://assine.metodoestrato.com/" },
  openGraph: {
    title: "Método Estrato — Gestão em Camadas para Cafeterias",
    description: "Sem planilha. Sem feeling. Sem fim de mês surpresa. Sistema de inteligência de gestão com IA para o seu café.",
    type: "website",
    url: "https://assine.metodoestrato.com",
    images: [{ url: "https://assine.metodoestrato.com/og-image.png" }],
    locale: "pt_BR",
    siteName: "Método Estrato",
  },
  twitter: {
    card: "summary_large_image",
    title: "Método Estrato — Gestão em Camadas para Cafeterias",
    description: "Sem planilha. Sem feeling. Sem fim de mês surpresa.",
    images: ["https://assine.metodoestrato.com/og-image.png"],
  },
  other: {
    "theme-color": "#1F2124",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${dmSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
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
                "Sistema de gestão em camadas para cafeterias, docerias, padarias artesanais e bistrôs.",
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
      <body className="bg-[#1F2124] text-[#F2F0E9] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
