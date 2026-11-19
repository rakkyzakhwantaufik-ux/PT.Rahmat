import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";
import PageLoader from "@/components/PageLoader";

export const metadata: Metadata = {
  metadataBase: new URL("https://rahmat-elektronik.co.id"),
  title: `${siteConfig.name} - ${siteConfig.tagline}`,
  description: siteConfig.description,
  keywords: [
    "PT. Rahmat",
    "Distributor Elektronik",
    "Solusi Elektronik Jakarta",
    "Pengadaan B2B Elektronik",
    "Service Center Elektronik",
    "Audio Visual Enterprise",
    "Smart Office Indonesia",
  ],
  authors: [{ name: siteConfig.legalName }],
  openGraph: {
    title: `${siteConfig.name} - ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "https://rahmat-elektronik.co.id",
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/hero-showroom.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Showroom Flagship`,
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-surface text-secondary selection:bg-primary-light selection:text-secondary">
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
