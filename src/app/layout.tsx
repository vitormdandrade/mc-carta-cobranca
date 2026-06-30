import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import Footer from "@/components/Footer";
import GtmPageView from "@/components/GtmPageView";
import { GTM_ID } from "@/lib/gtm";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL || "https://cartacobranca.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Carta de Cobrança — Envie uma Carta de Cobrança Formal em 60 Segundos | R$49,90",
  description:
    "Cliente não pagou? Gere uma carta de cobrança formal e com validade jurídica em 60 segundos. Ideal para MEIs, autônomos e pequenos empresários. Pagamento único de R$49,90.",
  keywords: [
    "carta de cobrança",
    "modelo carta de cobrança",
    "notificação extrajudicial",
    "cobrança de aluguel",
    "carta cobrança MEI",
    "modelo notificação extrajudicial",
    "cobrança formal",
    "gerador de carta de cobrança",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Carta de Cobrança",
    title: "Carta de Cobrança — Envie uma Carta de Cobrança Formal em 60 Segundos | R$49,90",
    description:
      "Gere uma carta de cobrança formal em 60 segundos. Sem precisar de advogado. Pagamento único de R$49,90.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carta de Cobrança — Envie uma Carta de Cobrança Formal em 60 Segundos | R$49,90",
    description:
      "Gere uma carta de cobrança formal em 60 segundos. Sem precisar de advogado. Pagamento único de R$49,90.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager (carrega o container + inicializa dataLayer) */}
        <Script id="gtm-base" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* Google Tag Manager (fallback noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        <Suspense fallback={null}>
          <GtmPageView />
        </Suspense>

        {children}
        <Footer />

        {/* Dados estruturados: Organization + SoftwareApplication */}
        <Script id="ld-json-org-app" type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                name: "Carta de Cobrança",
                url: "https://cartacobranca.vercel.app",
                description:
                  "Gerador de cartas de cobrança com validade jurídica para MEIs, autônomos e pequenos empresários — sem precisar de advogado.",
              },
              {
                "@type": "SoftwareApplication",
                name: "Carta de Cobrança",
                applicationCategory: "BusinessApplication",
                operatingSystem: "Web",
                offers: {
                  "@type": "Offer",
                  price: "49.90",
                  priceCurrency: "BRL",
                },
              },
            ],
          })}
        </Script>
      </body>
    </html>
  );
}
