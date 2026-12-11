"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { useToast } from "@/context/ToastContext";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/booking-utils";
import { siteConfig } from "@/data/site-config";

interface WhatsAppSubmissionProps {
  onBack: () => void;
}

export function WhatsAppSubmission({ onBack }: WhatsAppSubmissionProps) {
  const { state, resetBooking } = useBooking();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const message = buildWhatsAppMessage(state);
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      showToast("Enquiry message copied to clipboard.");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="border border-forest/15 bg-white p-6 sm:p-8 lg:p-10 space-y-8">
      <div className="border border-botanical/25 bg-ivory p-6 sm:p-8 space-y-4">
        <div className="inline-flex h-12 w-12 items-center justify-center bg-forest text-gold">
          <MessageCircle className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-botanical">
            Step 04 · WhatsApp Enquiry Ready
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-forest">
            Your enquiry is ready in WhatsApp.
          </h2>
          <p className="text-base text-charcoal/85">
            Send the prepared message to connect with our team.
          </p>
        </div>
        <p className="border-t border-forest/15 pt-3 text-xs leading-relaxed text-charcoal/70">
          Important: Opening WhatsApp does not confirm a reservation. Please
          tap send inside WhatsApp so our team can manually confirm room
          availability and final pricing for your dates.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] inline-flex items-center gap-2.5 bg-forest px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-botanical"
        >
          <MessageCircle className="h-4 w-4 text-gold" />
          <span>Open WhatsApp Chat</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          onClick={handleCopyMessage}
          className="min-h-[48px] inline-flex items-center gap-2 border border-forest/25 bg-ivory/60 px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-ivory cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-botanical" />
              <span>Copied Message</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-botanical" />
              <span>Copy Prepared Message</span>
            </>
          )}
        </button>
      </div>

      <p className="text-xs text-charcoal/65">
        Target WhatsApp configuration:{" "}
        <code className="bg-ivory px-1.5 py-0.5 text-forest">
          {siteConfig.whatsappNumber}
        </code>{" "}
        (replace this placeholder with the client&apos;s live WhatsApp number
        in <code className="bg-ivory px-1.5 py-0.5">src/data/site-config.ts</code>
        ).
      </p>

      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
          Prepared WhatsApp Enquiry Message
        </h3>
        <pre className="max-h-96 overflow-y-auto overflow-x-auto break-words whitespace-pre-wrap border border-forest/15 bg-ivory/50 p-4 sm:p-5 font-sans text-xs sm:text-sm leading-relaxed text-charcoal">
          {message}
        </pre>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] inline-flex items-center gap-2 border border-forest/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-ivory cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Edit Details</span>
          </button>

          <button
            type="button"
            onClick={resetBooking}
            className="min-h-[44px] inline-flex items-center gap-2 border border-forest/20 px-4 py-3 text-xs font-medium text-charcoal/75 transition-colors hover:border-forest hover:text-forest cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Start New Enquiry</span>
          </button>
        </div>

        <Link
          href="/"
          className="text-xs font-semibold uppercase tracking-[0.16em] text-botanical hover:text-forest transition-colors"
        >
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}
