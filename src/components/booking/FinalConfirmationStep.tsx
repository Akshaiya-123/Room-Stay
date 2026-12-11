"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Edit3,
  MessageCircle,
  AlertCircle,
  CheckSquare,
  Square,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import {
  BookingStep,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateEstimatedTotal,
  calculateNights,
  formatCurrencyINR,
  formatDisplayDate,
  getSelectedRoomLineItems,
} from "@/lib/booking-utils";
import { siteConfig } from "@/data/site-config";

interface FinalConfirmationStepProps {
  onBack: () => void;
  onEditStep: (step: BookingStep) => void;
  onProceedToWhatsApp: () => void;
}

export function FinalConfirmationStep({
  onBack,
  onEditStep,
  onProceedToWhatsApp,
}: FinalConfirmationStepProps) {
  const { state, setHasReviewedEnquiry } = useBooking();
  const [checkboxError, setCheckboxError] = useState(false);

  const nights = calculateNights(state.checkIn, state.checkOut);
  const lineItems = getSelectedRoomLineItems(state.selectedRooms, nights);
  const estimatedTotal = calculateEstimatedTotal(state.selectedRooms, nights);

  const handleSendWhatsApp = () => {
    if (!state.hasReviewedEnquiry) {
      setCheckboxError(true);
      return;
    }
    setCheckboxError(false);

    const message = buildWhatsAppMessage(state);
    const whatsappUrl = buildWhatsAppUrl(message);

    // Attempt to launch WhatsApp cleanly while moving to Step 6 with fallback controls
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onProceedToWhatsApp();
  };

  return (
    <div className="border border-forest/15 bg-white p-6 sm:p-8 lg:p-10 space-y-8">
      <div className="space-y-2 border-b border-forest/10 pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-botanical">
          Step 05 · Final Confirmation Review
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-forest">
          Ready to Plan Your Stay?
        </h2>
        <p className="text-sm text-charcoal/75">
          Please review your complete enquiry summary below before sending it
          directly to our team on WhatsApp.
        </p>
      </div>

      {/* Guest Details Summary */}
      <section className="border border-forest/15 bg-ivory/45 p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2 border-b border-forest/10 pb-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
            Guest Details
          </h3>
          <button
            type="button"
            onClick={() => onEditStep(4)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-botanical cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>Edit</span>
          </button>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
              Full Name
            </dt>
            <dd className="mt-0.5 font-semibold text-forest">
              {state.guestDetails.fullName}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
              Mobile Number
            </dt>
            <dd className="mt-0.5 font-semibold text-forest">
              {state.guestDetails.mobile}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
              Email Address
            </dt>
            <dd className="mt-0.5 font-medium text-charcoal">
              {state.guestDetails.email.trim() || "Not provided"}
            </dd>
          </div>
        </dl>
      </section>

      {/* Stay Details Summary */}
      <section className="border border-forest/15 bg-ivory/45 p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2 border-b border-forest/10 pb-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
            Stay Details
          </h3>
          <button
            type="button"
            onClick={() => onEditStep(1)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-botanical cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>Edit</span>
          </button>
        </div>
        <dl className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-sm">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
              Check-in
            </dt>
            <dd className="mt-0.5 font-semibold text-forest">
              {formatDisplayDate(state.checkIn)}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
              Check-out
            </dt>
            <dd className="mt-0.5 font-semibold text-forest">
              {formatDisplayDate(state.checkOut)}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
              Total Nights
            </dt>
            <dd className="mt-0.5 font-semibold text-forest">{nights}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
              Adults
            </dt>
            <dd className="mt-0.5 font-semibold text-forest">{state.adults}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
              Children
            </dt>
            <dd className="mt-0.5 font-semibold text-forest">
              {state.children}
            </dd>
          </div>
        </dl>
      </section>

      {/* Room Details Summary */}
      <section className="border border-forest/15 bg-ivory/45 p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-forest/10 pb-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
            Room Details
          </h3>
          <button
            type="button"
            onClick={() => onEditStep(2)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-botanical cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>Edit</span>
          </button>
        </div>

        <div className="divide-y divide-forest/10">
          {lineItems.map((item) => (
            <div
              key={item.room.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
            >
              <div>
                <p className="font-serif text-lg text-forest">
                  {item.room.name}
                </p>
                <p className="text-xs text-charcoal/70">
                  {item.room.categoryLabel} Collection · Quantity:{" "}
                  {item.quantity} · {formatCurrencyINR(item.room.pricePerNight)}
                  /night
                </p>
              </div>
              <p className="font-semibold text-forest">
                {formatCurrencyINR(item.subtotal)}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-baseline justify-between border-t border-forest/15 pt-4">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
            Estimated Total
          </span>
          <span className="font-serif text-3xl text-forest">
            {formatCurrencyINR(estimatedTotal)}
          </span>
        </div>
      </section>

      {/* Special Requests */}
      <section className="border border-forest/15 bg-ivory/45 p-5 sm:p-6 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
            Special Requests
          </h3>
          <button
            type="button"
            onClick={() => onEditStep(4)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-botanical cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>Edit</span>
          </button>
        </div>
        <p className="text-sm text-charcoal/80 whitespace-pre-line">
          {state.guestDetails.specialRequests.trim() || "None specified"}
        </p>
      </section>

      {/* Review Checkbox */}
      <div className="space-y-3 border-t border-forest/10 pt-5">
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={state.hasReviewedEnquiry}
            onChange={(e) => {
              setCheckboxError(false);
              setHasReviewedEnquiry(e.target.checked);
            }}
            className="sr-only"
          />
          <span className="mt-0.5 text-forest">
            {state.hasReviewedEnquiry ? (
              <CheckSquare className="h-5 w-5 text-forest" />
            ) : (
              <Square className="h-5 w-5 text-forest/50" />
            )}
          </span>
          <span className="text-sm font-medium text-forest">
            I have reviewed my booking enquiry details.
          </span>
        </label>

        {checkboxError && (
          <p
            role="alert"
            className="flex items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>
              Please tick the confirmation box above before opening WhatsApp.
            </span>
          </p>
        )}

        <p className="text-xs text-charcoal/65 leading-relaxed">
          {siteConfig.disclaimers.enquiryNotice}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 border border-forest/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:bg-ivory cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Edit Guest Details</span>
        </button>

        <button
          type="button"
          onClick={handleSendWhatsApp}
          className="inline-flex items-center gap-2.5 bg-forest px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-botanical cursor-pointer"
        >
          <MessageCircle className="h-4 w-4 text-gold" />
          <span>Send Enquiry via WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
