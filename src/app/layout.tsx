import type { Metadata } from "next";
import Script from "next/script";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

// Instrument Sans (licenza OFL): ospitato da Next sul nostro dominio, nessuna
// richiesta a Google dal browser del visitatore. Sostituisce Neue Haas Grotesk,
// i cui file in public/fonts erano pagine HTML e non si caricavano mai.
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-instrument-sans",
});

export const metadata: Metadata = {
  title: "YAS Architecture | Studio di Architettura a Brindisi",
  description: "Studio di architettura innovativo a Brindisi. Progetti residenziali, commerciali e interior design. Scopri i nostri lavori.",
  keywords: "architettura brindisi, interior design, progetti residenziali, design commerciale, studio architettura",

  // Open Graph for social sharing (Facebook, LinkedIn)
  openGraph: {
    title: "YAS Architecture | Progetti e Design",
    description: "Scopri i progetti di architettura e design dello studio YAS",
    url: "https://www.yas-arc.com",
    siteName: "YAS Architecture",
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: "https://www.yas-arc.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "YAS Architecture — Studio di architettura a Brindisi",
        type: "image/jpeg",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "YAS Architecture",
    description: "Studio di architettura a Brindisi — Progetti residenziali, commerciali, interior design",
    images: ["https://www.yas-arc.com/og-image.jpg"],
  },

  // Mobile optimization
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.yas-arc.com",
    name: "YAS Architecture Associati",
    image: "https://www.yas-arc.com/og-image.jpg",
    description: "Studio di architettura e design a Brindisi",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Piazza Marco Antonio Cavalerio, 21",
      addressLocality: "Brindisi",
      postalCode: "72100",
      addressCountry: "IT",
    },
    email: "studio@yas-arc.com",
    url: "https://www.yas-arc.com",
    sameAs: [
      "https://www.facebook.com/p/Y-A-S-architecture-100063041749591",
      "https://www.instagram.com/yas_architecture_/",
    ],
  };

  return (
    <html lang="it" className={`h-full antialiased ${instrumentSans.variable}`}>
      <head>
        {/* JSON-LD Schema for search engines */}
        <Script
          id="json-ld-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
