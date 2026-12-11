import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.brandName}`,
  description: `Privacy Policy for ${siteConfig.brandName} Munnar room-stay discovery and WhatsApp booking enquiry platform.`,
  alternates: {
    canonical: `${siteConfig.siteUrl}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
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
            Legal &amp; Enquiry Transparency
          </p>
          <h1 className="font-serif text-4xl font-normal text-forest">
            Privacy Policy
          </h1>
          <p className="text-xs text-charcoal/65">
            Demonstration Template — Replace with Client-Approved Policy Copy
          </p>
        </header>

        <div className="space-y-6 text-sm leading-relaxed text-charcoal/85">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-forest">
              1. Frontend-Only Enquiry Architecture
            </h2>
            <p>
              {siteConfig.brandName} operates as a direct stay-discovery and
              WhatsApp booking enquiry platform. This website does not maintain
              a backend database, user account system, or online payment
              gateway.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-forest">
              2. Information You Enter
            </h2>
            <p>
              Trip dates, guest counts, and preferred room selections may be
              temporarily stored in your browser&apos;s session storage so your
              selections remain intact while browsing room details. Guest
              contact information (name, mobile number, optional email, and
              special requests) is formatted solely into your WhatsApp enquiry
              message when you choose to send it.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-forest">
              3. Third-Party Messaging (WhatsApp)
            </h2>
            <p>
              When you tap &ldquo;Send Enquiry via WhatsApp,&rdquo; you are
              directed to WhatsApp with your prepared enquiry text. Any messages
              you send via WhatsApp are governed by WhatsApp&apos;s own privacy
              terms and the property&apos;s direct communication policies.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
