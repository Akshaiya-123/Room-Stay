"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  Users,
  BedDouble,
  Minus,
  Plus,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import {
  calculateNights,
  getLocalDateString,
  validateStayDetails,
} from "@/lib/booking-utils";

export function QuickBookingSearch() {
  const router = useRouter();
  const { state, updateStayDetails, setCurrentStep } = useBooking();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const todayStr = getLocalDateString(0);
  const nights = calculateNights(state.checkIn, state.checkOut);

  const handleCheckInChange = (val: string) => {
    setErrorMessage(null);
    updateStayDetails({ checkIn: val });
  };

  const handleCheckOutChange = (val: string) => {
    setErrorMessage(null);
    updateStayDetails({ checkOut: val });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateStayDetails(
      state.checkIn,
      state.checkOut,
      state.adults,
      state.children,
      state.requestedRooms
    );

    if (!validation.valid) {
      const firstError =
        validation.errors.checkIn ||
        validation.errors.checkOut ||
        validation.errors.adults ||
        validation.errors.requestedRooms ||
        "Please check your dates and guest selection.";
      setErrorMessage(firstError);
      return;
    }

    setErrorMessage(null);
    setCurrentStep(2);
    router.push("/booking?step=2");
  };

  return (
    <section
      id="quick-search"
      aria-label="Quick Stay Search"
      className="relative z-20 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10 -mt-10 sm:-mt-16 lg:-mt-20"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white border border-forest/15 shadow-[0_20px_50px_rgba(24,61,50,0.12)]"
      >
        {/* Top subtle bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-forest/10 bg-ivory/70 px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-forest">
          <span className="font-semibold">
            Plan Your Munnar Stay Enquiry
          </span>
          <span className="text-botanical font-medium">
            {nights > 0
              ? `${nights} ${nights === 1 ? "Night" : "Nights"} Selected`
              : "Select Valid Dates"}
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-forest/10 md:grid-cols-2 md:divide-y-0 lg:grid-cols-12 lg:divide-x">
          {/* Check-in */}
          <div className="p-4 sm:p-5 lg:col-span-3">
            <label
              htmlFor="quick-checkin"
              className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-botanical"
            >
              <CalendarDays className="h-3.5 w-3.5 text-gold" />
              <span>Check-in</span>
            </label>
            <input
              id="quick-checkin"
              type="date"
              min={todayStr}
              value={state.checkIn}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="mt-2 w-full bg-transparent text-sm font-semibold text-charcoal focus:outline-none"
            />
          </div>

          {/* Check-out */}
          <div className="p-4 sm:p-5 lg:col-span-3 md:border-l md:border-forest/10">
            <label
              htmlFor="quick-checkout"
              className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-botanical"
            >
              <CalendarDays className="h-3.5 w-3.5 text-gold" />
              <span>Check-out</span>
            </label>
            <input
              id="quick-checkout"
              type="date"
              min={state.checkIn || todayStr}
              value={state.checkOut}
              onChange={(e) => handleCheckOutChange(e.target.value)}
              className="mt-2 w-full bg-transparent text-sm font-semibold text-charcoal focus:outline-none"
            />
          </div>

          {/* Guests: Adults & Children */}
          <div className="p-4 sm:p-5 lg:col-span-3 md:border-t md:border-forest/10 lg:border-t-0">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-botanical">
              <Users className="h-3.5 w-3.5 text-gold" />
              <span>Guests</span>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-3">
              {/* Adults */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-charcoal/75">Adults</span>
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
                    className="flex h-7 w-7 items-center justify-center text-forest transition-colors hover:bg-ivory disabled:opacity-40"
                    disabled={state.adults <= 1}
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-7 text-center text-xs font-semibold text-charcoal">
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
                    className="flex h-7 w-7 items-center justify-center text-forest transition-colors hover:bg-ivory"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-charcoal/75">Children</span>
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
                    className="flex h-7 w-7 items-center justify-center text-forest transition-colors hover:bg-ivory disabled:opacity-40"
                    disabled={state.children <= 0}
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-7 text-center text-xs font-semibold text-charcoal">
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
                    className="flex h-7 w-7 items-center justify-center text-forest transition-colors hover:bg-ivory"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Rooms & CTA */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center justify-between gap-4 p-4 sm:p-5 lg:col-span-3 md:border-t md:border-l md:border-forest/10 lg:border-t-0">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-botanical">
                <BedDouble className="h-3.5 w-3.5 text-gold" />
                <span>Rooms</span>
              </div>
              <div className="mt-2 inline-flex items-center border border-forest/20">
                <button
                  type="button"
                  aria-label="Decrease rooms"
                  onClick={() => {
                    setErrorMessage(null);
                    updateStayDetails({
                      requestedRooms: Math.max(1, state.requestedRooms - 1),
                    });
                  }}
                  className="flex h-7 w-7 items-center justify-center text-forest transition-colors hover:bg-ivory disabled:opacity-40"
                  disabled={state.requestedRooms <= 1}
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-8 text-center text-xs font-semibold text-charcoal">
                  {state.requestedRooms}
                </span>
                <button
                  type="button"
                  aria-label="Increase rooms"
                  onClick={() => {
                    setErrorMessage(null);
                    updateStayDetails({
                      requestedRooms: Math.min(8, state.requestedRooms + 1),
                    });
                  }}
                  className="flex h-7 w-7 items-center justify-center text-forest transition-colors hover:bg-ivory"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors duration-300 hover:bg-botanical cursor-pointer"
            >
              <span>Find My Stay</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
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
    </section>
  );
}
