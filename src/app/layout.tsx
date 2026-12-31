import type { Metadata } from "next";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME, SITE_URL, pageMeta } from "@/lib/seo";
import "./globals.css";
import Header from "@/components/Header";
import HydrationErrorSuppressor from "@/components/HydrationErrorSuppressor";
import ClientErrorBoundary from "@/components/ClientErrorBoundary";
import Footer from '@/components/Footer';
import ThemeProvider from "@/components/ThemeProvider";
import ScrollToTopButton from "@/components/ScrollToTopButton";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta(HOME_TITLE, HOME_DESCRIPTION),
  applicationName: SITE_NAME,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Museum",
  name: SITE_NAME,
  url: SITE_URL,
  description: HOME_DESCRIPTION,
  image: `${SITE_URL}/og.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "12, rue du Parc",
    postalCode: "20070",
    addressLocality: "Casablanca",
    addressCountry: "MA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <HydrationErrorSuppressor />
        <ClientErrorBoundary>
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
          <ScrollToTopButton />
        </ThemeProvider>
        </ClientErrorBoundary>
      </body>
    </html>
  );
}
