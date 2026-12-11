import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${siteConfig.brandName}`,
  description: `Terms and Conditions for ${siteConfig.brandName} Munnar room-stay discovery and WhatsApp booking enquiry platform.`,
  alternates: {
    canonical: `${siteConfig.siteUrl}/terms-and-conditions`,
  },
};

export default function TermsPage() {
  return (
    <div className="bg-ivory pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-botanical"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <header className="space-y-3 border-b border-forest/15 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-botanical">
            Enquiry Guidelines
          </p>
          <h1 className="font-serif text-4xl font-normal text-forest">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-charcoal/65">
            Demonstration Template — Replace with Client-Approved Terms
          </p>
        </header>

        <div className="space-y-6 text-sm leading-relaxed text-charcoal/85">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-forest">
              1. Enquiry vs. Confirmed Reservation
            </h2>
            <p>
              Selecting rooms and opening WhatsApp submits an accommodation
              enquiry only. It does not check real-time inventory or generate a
              confirmed booking. Reservations are confirmed only after the
              property team verifies availability and shares final confirmation
              details with you directly.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-forest">
              2. Estimated Pricing &amp; Representative Imagery
            </h2>
            <p>{siteConfig.disclaimers.pricingNotice}</p>
            <p>{siteConfig.disclaimers.imageryNotice}</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-forest">
              3. Munnar Destination Suggestions
            </h2>
            <p>
              Experiences highlighted in the Munnar Guide section represent
              general regional attractions in Munnar, Kerala, and are not
              services guaranteed or operated by the accommodation property.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
