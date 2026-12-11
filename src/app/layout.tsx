import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site-config";
import { BookingProvider } from "@/context/BookingContext";
import { ToastProvider } from "@/context/ToastContext";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: siteConfig.seo.keywords,
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  openGraph: {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1600,
        height: 1067,
        alt: "Misty tea plantations in Munnar, Kerala — MIST & MOSS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [siteConfig.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(siteConfig.seo.googleSiteVerification
    ? {
        verification: {
          google: siteConfig.seo.googleSiteVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lodgingBusinessLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: siteConfig.brandName,
    description: siteConfig.seo.defaultDescription,
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}${siteConfig.seo.ogImage}`,
    areaServed: {
      "@type": "Place",
      name: siteConfig.shortLocation,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Munnar",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(lodgingBusinessLd),
          }}
        />
        <MotionProvider>
          <ToastProvider>
            <BookingProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </BookingProvider>
          </ToastProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
