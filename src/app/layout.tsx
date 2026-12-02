import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";
import { RegisterServiceWorker } from "@/components/pwa/register-sw";
import { JsonLd } from "@/components/seo/json-ld";
import { businessInfo } from "@/data/business";
import { siteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: "MK Barbearia",
    template: "%s · MK Barbearia",
  },
  description: businessInfo.description,
  applicationName: "MK Barbearia",
  keywords: [
    "MK Barbearia",
    "barbearia",
    "Ribeirão Preto",
    "corte masculino",
    "barba",
    "Marcos",
    "agendamento",
  ],
  authors: [{ name: "MK Barbearia" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "MK Barbearia",
    title: "MK Barbearia",
    description: businessInfo.description,
    images: [
      {
        url: `${siteUrl}/og.png`,
        width: 1200,
        height: 630,
        alt: "Logo da MK Barbearia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MK Barbearia",
    description: businessInfo.description,
    images: [`${siteUrl}/og.png`],
  },
  robots: { index: true, follow: true },
  appleWebApp: {
    capable: true,
    title: "MK Barbearia",
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`dark ${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://cal.com" />
        <link rel="preconnect" href="https://app.cal.com" />
        <link rel="dns-prefetch" href="https://cal.com" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <JsonLd />
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <div className="flex min-h-dvh flex-col">
          <Navbar />
          <main id="conteudo" className="flex min-h-0 flex-1 flex-col">
            {children}
          </main>
          <Footer />
          <StickyCta />
        </div>
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
