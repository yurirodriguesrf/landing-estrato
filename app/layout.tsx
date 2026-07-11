import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#1F2124",
};

export const metadata: Metadata = {
  title: "Método Estrato — Gestão em Camadas para Cafeterias e Negócios de Alimentação",
  description:
    "Sistema de inteligência de gestão para cafeterias, bistrôs, docerias e padarias artesanais. Quatro camadas — do operacional ao crescimento — para decisões com dado, não com impressão. 14 dias grátis, sem cartão.",
  robots: "index, follow",
  alternates: { canonical: "https://assine.metodoestrato.com/" },
  openGraph: {
    title: "Método Estrato — Gestão em Camadas para Cafeterias",
    description:
      "Sem planilha. Sem feeling. Sem fim de mês surpresa. Sistema de inteligência de gestão com IA para o seu café.",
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
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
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
