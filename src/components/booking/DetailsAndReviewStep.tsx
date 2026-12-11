"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  CheckSquare,
  Edit3,
  Mail,
  MessageCircle,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Square,
  User,
  Users,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import {
  BookingStep,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCapacityStatus,
  calculateNights,
  formatCurrencyINR,
  formatDisplayDate,
  getSelectedRoomLineItems,
  validateGuestDetails,
} from "@/lib/booking-utils";
import { siteConfig } from "@/data/site-config";

interface DetailsAndReviewStepProps {
  onBack: () => void;
  onEditStep: (step: BookingStep) => void;
  onProceedToWhatsApp: () => void;
}

export function DetailsAndReviewStep({
  onBack,
  onEditStep,
  onProceedToWhatsApp,
}: DetailsAndReviewStepProps) {
  const { state, setRoomQuantity, updateGuestDetails, setHasReviewedEnquiry } =
    useBooking();
  const [showErrors, setShowErrors] = useState(false);

  const nights = calculateNights(state.checkIn, state.checkOut);
  const lineItems = getSelectedRoomLineItems(state.selectedRooms, nights);
  const capacity = calculateCapacityStatus(
    state.selectedRooms,
    state.adults,
    state.children
  );
  const guestValidation = validateGuestDetails(state.guestDetails);
  const estimatedTotal = lineItems.reduce(
    (sum, item) => sum + item.subtotal,
    0
  );

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !capacity.isValid ||
      !guestValidation.valid ||
      !state.hasReviewedEnquiry
    ) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);

    const message = buildWhatsAppMessage(state);
    const whatsappUrl = buildWhatsAppUrl(message);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onProceedToWhatsApp();
  };

  return (
    <form
      onSubmit={handleSendWhatsApp}
      noValidate
      className="border border-forest/15 bg-white p-6 sm:p-8 lg:p-10 space-y-8"
    >
      <div className="space-y-2 border-b border-forest/10 pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-botanical">
          Step 03 · Your Details &amp; Review
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-forest">
          Almost Done — Review &amp; Send Enquiry.
        </h2>
        <p className="text-sm text-charcoal/75">
          Check your selected dates and rooms, enter your contact details, and
          send your complete enquiry directly to our team on WhatsApp.
        </p>
      </div>

      {/* Compact Stay & Room Review Card */}
      <div className="border border-forest/15 bg-ivory/50 p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-forest/15 pb-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5 text-sm">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-botanical">
                  Stay Dates ({nights} {nights === 1 ? "Night" : "Nights"})
                </p>
                <p className="mt-0.5 font-semibold text-forest">
                  {formatDisplayDate(state.checkIn)} →{" "}
                  {formatDisplayDate(state.checkOut)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onEditStep(1)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-botanical hover:text-forest cursor-pointer shrink-0"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Edit</span>
            </button>
          </div>

          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5 text-sm">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-botanical">
                  Guests
                </p>
                <p className="mt-0.5 font-semibold text-forest">
                  {state.adults} {state.adults === 1 ? "Adult" : "Adults"}
                  {state.children > 0
                    ? `, ${state.children} ${
                        state.children === 1 ? "Child" : "Children"
                      }`
                    : ""}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onEditStep(1)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-botanical hover:text-forest cursor-pointer shrink-0"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Edit</span>
            </button>
          </div>
        </div>

        {/* Rooms & Inline Quantity Adjustments */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
              Selected Rooms &amp; Price Breakdown
            </h3>
            <button
              type="button"
              onClick={() => onEditStep(2)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-forest underline underline-offset-4 hover:text-botanical cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add / Change Rooms</span>
            </button>
          </div>

          {lineItems.length === 0 ? (
            <div className="border border-dashed border-forest/25 bg-white p-4 text-center space-y-2">
              <p className="text-xs text-charcoal/80">
                Please select at least one room to continue.
              </p>
              <button
                type="button"
                onClick={() => onEditStep(2)}
                className="bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory cursor-pointer"
              >
                Choose Rooms
              </button>
            </div>
          ) : (
            <div className="divide-y divide-forest/10 border border-forest/15 bg-white">
              {lineItems.map((item) => (
                <div
                  key={item.room.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4"
                >
                  <div>
                    <p className="font-serif text-lg text-forest">
                      {item.room.name}{" "}
                      <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-botanical">
                        · {item.room.categoryLabel}
                      </span>
                    </p>
                    <p className="text-xs text-charcoal/70">
                      {formatCurrencyINR(item.room.pricePerNight)} ×{" "}
                      {item.quantity} {item.quantity === 1 ? "room" : "rooms"} ×{" "}
                      {nights} {nights === 1 ? "night" : "nights"}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className="inline-flex items-center border border-forest/20">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.room.name}`}
                        onClick={() =>
                          setRoomQuantity(item.room.id, item.quantity - 1)
                        }
                        className="flex h-10 w-10 items-center justify-center text-forest hover:bg-ivory cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold text-forest">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.room.name}`}
                        onClick={() =>
                          setRoomQuantity(
                            item.room.id,
                            Math.min(8, item.quantity + 1)
                          )
                        }
                        className="flex h-10 w-10 items-center justify-center text-forest hover:bg-ivory cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="font-serif text-xl text-forest min-w-[85px] text-right">
                      {formatCurrencyINR(item.subtotal)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!capacity.isValid && (
            <div
              role="alert"
              className="flex items-start gap-2 border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{capacity.message}</span>
            </div>
          )}

          <div className="flex flex-wrap items-baseline justify-between gap-2 pt-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-botanical">
                Estimated Total
              </p>
              <p className="text-[11px] text-charcoal/65">
                {siteConfig.disclaimers.pricingNotice}
              </p>
            </div>
            <p className="font-serif text-3xl text-forest">
              {formatCurrencyINR(estimatedTotal)}
            </p>
          </div>
        </div>
      </div>

      {/* Guest Details Form */}
      <div className="space-y-5">
        <h3 className="font-serif text-2xl text-forest border-b border-forest/10 pb-2">
          Your Contact Details
        </h3>

        <div className="space-y-2">
          <label
            htmlFor="guest-full-name"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest"
          >
            <User className="h-4 w-4 text-gold" />
            <span>
              Full Name <span className="text-red-700">*</span>
            </span>
          </label>
          <input
            id="guest-full-name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Ananya Menon"
            value={state.guestDetails.fullName}
            onChange={(e) => updateGuestDetails({ fullName: e.target.value })}
            className="w-full min-h-[48px] border border-forest/25 bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none"
          />
          {showErrors && guestValidation.errors.fullName && (
            <p className="flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{guestValidation.errors.fullName}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label
              htmlFor="guest-mobile"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest"
            >
              <Phone className="h-4 w-4 text-gold" />
              <span>
                Mobile Number <span className="text-red-700">*</span>
              </span>
            </label>
            <input
              id="guest-mobile"
              type="tel"
              required
              autoComplete="tel"
              placeholder="e.g. +91 98765 43210"
              value={state.guestDetails.mobile}
              onChange={(e) => updateGuestDetails({ mobile: e.target.value })}
              className="w-full min-h-[48px] border border-forest/25 bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none"
            />
            {showErrors && guestValidation.errors.mobile && (
              <p className="flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{guestValidation.errors.mobile}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="guest-email"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest"
            >
              <Mail className="h-4 w-4 text-gold" />
              <span>
                Email{" "}
                <span className="font-normal lowercase text-charcoal/55">
                  (optional)
                </span>
              </span>
            </label>
            <input
              id="guest-email"
              type="email"
              autoComplete="email"
              placeholder="e.g. ananya@example.com"
              value={state.guestDetails.email}
              onChange={(e) => updateGuestDetails({ email: e.target.value })}
              className="w-full min-h-[48px] border border-forest/25 bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none"
            />
            {showErrors && guestValidation.errors.email && (
              <p className="flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{guestValidation.errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="guest-requests"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest"
          >
            <MessageSquare className="h-4 w-4 text-gold" />
            <span>
              Special Requests{" "}
              <span className="font-normal lowercase text-charcoal/55">
                (optional)
              </span>
            </span>
          </label>
          <textarea
            id="guest-requests"
            rows={3}
            placeholder="Share arrival timing notes, adjoining room preferences, or quiet room requests..."
            value={state.guestDetails.specialRequests}
            onChange={(e) =>
              updateGuestDetails({ specialRequests: e.target.value })
            }
            className="w-full border border-forest/25 bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none resize-y"
          />
        </div>
      </div>

      {/* Review Checkbox */}
      <div
        className={`space-y-2 border p-4 transition-colors ${
          showErrors && !state.hasReviewedEnquiry
            ? "border-red-400 bg-red-50/70"
            : state.hasReviewedEnquiry
            ? "border-botanical/35 bg-ivory/60"
            : "border-forest/20 bg-ivory/40"
        }`}
      >
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={state.hasReviewedEnquiry}
            onChange={(e) => setHasReviewedEnquiry(e.target.checked)}
            className="sr-only"
          />
          <span className="mt-0.5 text-forest">
            {state.hasReviewedEnquiry ? (
              <CheckSquare className="h-5 w-5 text-forest" />
            ) : (
              <Square className="h-5 w-5 text-forest/60" />
            )}
          </span>
          <span className="text-sm font-semibold text-forest">
            I have reviewed my booking enquiry details.
          </span>
        </label>

        {showErrors && !state.hasReviewedEnquiry && (
          <p
            role="alert"
            className="flex items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>
              Please tick the box above to confirm your enquiry details.
            </span>
          </p>
        )}

        <p className="text-xs text-charcoal/65 leading-relaxed">
          {siteConfig.disclaimers.enquiryNotice}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-5">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[46px] inline-flex items-center gap-2 border border-forest/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:bg-ivory cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Rooms</span>
        </button>

        <button
          type="submit"
          className="min-h-[50px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-forest px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-all hover:bg-botanical active:scale-[0.98] cursor-pointer"
        >
          <MessageCircle className="h-4 w-4 text-gold" />
          <span>Send Enquiry via WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
