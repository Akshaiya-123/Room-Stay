"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Phone,
  Mail,
  MessageSquare,
  AlertCircle,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { validateGuestDetails } from "@/lib/booking-utils";

interface GuestDetailsStepProps {
  onBack: () => void;
  onNext: () => void;
}

export function GuestDetailsStep({ onBack, onNext }: GuestDetailsStepProps) {
  const { state, updateGuestDetails } = useBooking();
  const [showErrors, setShowErrors] = useState(false);

  const validation = validateGuestDetails(state.guestDetails);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validation.valid) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    onNext();
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-forest/15 bg-white p-6 sm:p-8 lg:p-10 space-y-8"
    >
      <div className="space-y-2 border-b border-forest/10 pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-botanical">
          Step 04 · Guest Details
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-forest">
          Tell Us a Little About Yourself.
        </h2>
        <p className="text-sm text-charcoal/75">
          Share your name and contact details so our team knows who to reply to
          on WhatsApp when confirming room availability.
        </p>
      </div>

      <div className="space-y-6">
        {/* Full Name */}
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
            className="w-full border border-forest/25 bg-ivory/40 px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none"
          />
          {showErrors && validation.errors.fullName && (
            <p className="flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{validation.errors.fullName}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Mobile Number */}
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
              className="w-full border border-forest/25 bg-ivory/40 px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none"
            />
            {showErrors && validation.errors.mobile && (
              <p className="flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{validation.errors.mobile}</span>
              </p>
            )}
          </div>

          {/* Email Address (Optional) */}
          <div className="space-y-2">
            <label
              htmlFor="guest-email"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest"
            >
              <Mail className="h-4 w-4 text-gold" />
              <span>
                Email Address{" "}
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
              className="w-full border border-forest/25 bg-ivory/40 px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none"
            />
            {showErrors && validation.errors.email && (
              <p className="flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{validation.errors.email}</span>
              </p>
            )}
          </div>
        </div>

        {/* Special Requests */}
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
            rows={4}
            placeholder="Share arrival timing notes, adjoining room preferences, or quiet room requests..."
            value={state.guestDetails.specialRequests}
            onChange={(e) =>
              updateGuestDetails({ specialRequests: e.target.value })
            }
            className="w-full border border-forest/25 bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none resize-y"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 border border-forest/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:bg-ivory cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Review</span>
        </button>

        <button
          type="submit"
          className="group inline-flex items-center gap-2.5 bg-forest px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-botanical cursor-pointer"
        >
          <span>Review My Enquiry</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}
