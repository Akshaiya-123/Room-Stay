"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  Users,
  Minus,
  Plus,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { useToast } from "@/context/ToastContext";
import { DateRangePickerModal } from "@/components/DateRangePickerModal";
import {
  calculateCapacityStatus,
  calculateNights,
  formatDisplayDate,
  validateStayDetails,
} from "@/lib/booking-utils";

export function QuickBookingSearch() {
  const router = useRouter();
  const { state, updateStayDetails, setCurrentStep } = useBooking();
  const { showToast } = useToast();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [dateModalOpen, setDateModalOpen] = useState(false);

  const nights = calculateNights(state.checkIn, state.checkOut);

  const handleApplyDates = (nextIn: string, nextOut: string) => {
    setErrorMessage(null);
    updateStayDetails({
      checkIn: nextIn,
      checkOut: nextOut,
      hasConfirmedDates: true,
    });
    const count = calculateNights(nextIn, nextOut);
    if (count > 0) {
      showToast(
        `Dates set for ${count} ${count === 1 ? "night" : "nights"}.`,
        "info"
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateStayDetails(
      state.checkIn,
      state.checkOut,
      state.adults,
      state.children
    );

    if (!validation.valid) {
      const firstError =
        validation.errors.checkIn ||
        validation.errors.checkOut ||
        validation.errors.adults ||
        "Please check your dates and guest selection.";
      setErrorMessage(firstError);
      return;
    }

    setErrorMessage(null);
    updateStayDetails({ hasConfirmedDates: true });

    const capacityValid = calculateCapacityStatus(
      state.selectedRooms,
      state.adults,
      state.children
    ).isValid;

    const nextStep = capacityValid ? 3 : 2;
    setCurrentStep(nextStep);
    router.push(`/booking?step=${nextStep}`);
  };

  return (
    <section
      id="quick-search"
      aria-label="Quick Stay Search"
      className="scroll-mt-24 relative z-20 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10 -mt-8 sm:-mt-14 lg:-mt-16"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white border border-forest/15 shadow-[0_20px_50px_rgba(24,61,50,0.12)]"
      >
        {/* Top subtle bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-forest/10 bg-ivory/80 px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-forest">
          <span className="font-semibold">Plan Your Munnar Stay</span>
          <span className="font-semibold text-botanical">
            {nights > 0
              ? `${nights} ${nights === 1 ? "Night" : "Nights"} · ${
                  state.adults + state.children
                } ${state.adults + state.children === 1 ? "Guest" : "Guests"}`
              : "Tap below to choose dates"}
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-forest/10 md:grid-cols-2 md:divide-y-0 xl:grid-cols-12 xl:divide-x">
          {/* Check-in */}
          <button
            type="button"
            onClick={() => setDateModalOpen(true)}
            className="p-4 sm:p-5 xl:col-span-3 text-left hover:bg-ivory/50 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-botanical">
              <CalendarDays className="h-3.5 w-3.5 text-gold" />
              <span>Check-in Date</span>
            </span>
            <span className="mt-2 block text-sm sm:text-base font-semibold text-forest">
              {formatDisplayDate(state.checkIn)}
            </span>
            <span className="mt-0.5 block text-[11px] text-charcoal/60">
              Tap to choose date
            </span>
          </button>

          {/* Check-out */}
          <button
            type="button"
            onClick={() => setDateModalOpen(true)}
            className="p-4 sm:p-5 xl:col-span-3 md:border-l md:border-forest/10 text-left hover:bg-ivory/50 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-botanical">
              <CalendarDays className="h-3.5 w-3.5 text-gold" />
              <span>Check-out Date</span>
            </span>
            <span className="mt-2 block text-sm sm:text-base font-semibold text-forest">
              {formatDisplayDate(state.checkOut)}
            </span>
            <span className="mt-0.5 block text-[11px] text-charcoal/60">
              {nights > 0
                ? `${nights} ${nights === 1 ? "night" : "nights"} stay`
                : "Tap to choose date"}
            </span>
          </button>

          {/* Guests: Adults & Children */}
          <div className="p-4 sm:p-5 xl:col-span-4 md:border-t md:border-forest/10 xl:border-t-0">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-botanical">
              <Users className="h-3.5 w-3.5 text-gold" />
              <span>Guests</span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-4 sm:gap-5">
              {/* Adults */}
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-medium text-charcoal/80">
                  Adults
                </span>
                <div className="inline-flex items-center border border-forest/20">
                  <button
                    type="button"
                    aria-label="Decrease adults"
                    onClick={() => {
                      setErrorMessage(null);
                      updateStayDetails({
                        adults: Math.max(1, state.adults - 1),
                      });
                    }}
                    className="flex h-11 w-11 items-center justify-center text-forest transition-colors hover:bg-ivory disabled:opacity-40 cursor-pointer"
                    disabled={state.adults <= 1}
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-charcoal">
                    {state.adults}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase adults"
                    onClick={() => {
                      setErrorMessage(null);
                      updateStayDetails({
                        adults: Math.min(16, state.adults + 1),
                      });
                    }}
                    className="flex h-11 w-11 items-center justify-center text-forest transition-colors hover:bg-ivory cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-medium text-charcoal/80">
                  Children
                </span>
                <div className="inline-flex items-center border border-forest/20">
                  <button
                    type="button"
                    aria-label="Decrease children"
                    onClick={() => {
                      setErrorMessage(null);
                      updateStayDetails({
                        children: Math.max(0, state.children - 1),
                      });
                    }}
                    className="flex h-11 w-11 items-center justify-center text-forest transition-colors hover:bg-ivory disabled:opacity-40 cursor-pointer"
                    disabled={state.children <= 0}
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-charcoal">
                    {state.children}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase children"
                    onClick={() => {
                      setErrorMessage(null);
                      updateStayDetails({
                        children: Math.min(12, state.children + 1),
                      });
                    }}
                    className="flex h-11 w-11 items-center justify-center text-forest transition-colors hover:bg-ivory cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Primary CTA */}
          <div className="flex items-center p-4 sm:p-5 xl:col-span-2 md:border-t md:border-l md:border-forest/10 xl:border-t-0">
            <button
              type="submit"
              className="group min-h-[50px] w-full inline-flex items-center justify-center gap-2 whitespace-nowrap bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-all duration-300 hover:bg-botanical active:scale-[0.98] cursor-pointer"
            >
              <span>Find My Stay</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="flex items-center gap-2 border-t border-red-200 bg-red-50 px-5 py-3 text-xs font-medium text-red-800"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
      </form>

      <DateRangePickerModal
        isOpen={dateModalOpen}
        initialCheckIn={state.checkIn}
        initialCheckOut={state.checkOut}
        onClose={() => setDateModalOpen(false)}
        onApply={handleApplyDates}
      />
    </section>
  );
}
