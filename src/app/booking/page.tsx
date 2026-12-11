import React, { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import { BookingLayout } from "@/components/booking/BookingLayout";

export const metadata: Metadata = {
  title: `Book Your Munnar Stay | Direct WhatsApp Enquiry — ${siteConfig.brandName}`,
  description:
    "Select your travel dates, compare Mountain View Suites and comfortable budget rooms in Munnar, calculate estimated stay pricing, and send your enquiry via WhatsApp.",
  alternates: {
    canonical: `${siteConfig.siteUrl}/booking`,
  },
  openGraph: {
    title: `Plan Your Munnar Stay | ${siteConfig.brandName}`,
    description:
      "Multi-step room stay discovery and direct WhatsApp booking enquiry for Munnar, Kerala.",
    url: `${siteConfig.siteUrl}/booking`,
    images: [{ url: siteConfig.seo.ogImage }],
  },
};

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ivory pt-28 px-6 text-center text-sm text-forest">
          Loading your Munnar stay planner...
        </div>
      }
    >
      <BookingLayout />
    </Suspense>
  );
}
