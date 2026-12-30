import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCta from "@/components/layout/FloatingCta";
import SmoothScroll from "@/components/motion/SmoothScroll";
import CustomCursor from "@/components/motion/CustomCursor";
import Analytics from "@/components/layout/Analytics";
import JsonLd from "@/components/seo/JsonLd";
import { site } from "@/lib/site";
import { services } from "@/content/services";

const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-latin-wght-normal.woff2", style: "normal", weight: "400 900" },
    { path: "../fonts/playfair-display-latin-wght-italic.woff2", style: "italic", weight: "400 900" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Greyline Web: Website Design & Development, Delivered Fast | Shopify, WordPress & Growth Marketing",
    template: "%s | Greyline Web",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const org = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#organisation`,
    name: site.name,
    description: site.description,
    url: site.url,
    logo: `${site.url}/brand/greyline-social-icon.png`,
    image: `${site.url}/brand/greyline-social-icon.png`,
    slogan: site.tagline,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    areaServed: ["US", "GB", "AE", "EU", "AU", "IN"].map((c) => ({ "@type": "Place", name: c })),
    knowsAbout: services.map((s) => s.title),
    sameAs: Object.values(site.social).filter(Boolean),
  };

  return (
    <html lang="en" className={`${playfair.variable} ${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important}[style*="translateY"]{transform:none!important}`}</style>
        </noscript>
        <JsonLd data={org} />
        <SmoothScroll />
        <CustomCursor />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingCta />
        <Analytics />
      </body>
    </html>
  );
}
