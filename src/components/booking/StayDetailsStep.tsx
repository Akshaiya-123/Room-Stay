"use client";

import React, { useState } from "react";
import {
  CalendarDays,
  Users,
  BedDouble,
  Minus,
  Plus,
  ArrowRight,
  AlertCircle,
  Moon,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import {
  calculateNights,
  formatDisplayDate,
  getLocalDateString,
  validateStayDetails,
} from "@/lib/booking-utils";

interface StayDetailsStepProps {
  onNext: () => void;
}

export function StayDetailsStep({ onNext }: StayDetailsStepProps) {
  const { state, updateStayDetails } = useBooking();
  const [showErrors, setShowErrors] = useState(false);

  const todayStr = getLocalDateString(0);
  const validation = validateStayDetails(
    state.checkIn,
    state.checkOut,
    state.adults,
    state.children,
    state.requestedRooms
  );
  const nights = calculateNights(state.checkIn, state.checkOut);

  const handleContinue = (e: React.FormEvent) => {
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
      onSubmit={handleContinue}
      noValidate
      className="border border-forest/15 bg-white p-6 sm:p-8 lg:p-10 space-y-8"
    >
      <div className="space-y-2 border-b border-forest/10 pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-botanical">
          Step 01 · Stay Details
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-forest">
          Let&apos;s Plan Your Munnar Escape.
        </h2>
        <p className="text-sm text-charcoal/75">
          Choose your travel dates and party size so we can calculate your
          estimated stay and help verify suitable room capacities.
        </p>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="booking-checkin"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest"
          >
            <CalendarDays className="h-4 w-4 text-gold" />
            <span>Check-in Date</span>
          </label>
          <input
            id="booking-checkin"
            type="date"
            min={todayStr}
            value={state.checkIn}
            onChange={(e) => updateStayDetails({ checkIn: e.target.value })}
            className="w-full border border-forest/25 bg-ivory/40 px-4 py-3.5 text-sm font-medium text-charcoal focus:border-forest focus:bg-white focus:outline-none"
          />
          {showErrors && validation.errors.checkIn && (
            <p className="flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{validation.errors.checkIn}</span>
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="booking-checkout"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest"
          >
            <CalendarDays className="h-4 w-4 text-gold" />
            <span>Check-out Date</span>
          </label>
          <input
            id="booking-checkout"
            type="date"
            min={state.checkIn || todayStr}
            value={state.checkOut}
            onChange={(e) => updateStayDetails({ checkOut: e.target.value })}
            className="w-full border border-forest/25 bg-ivory/40 px-4 py-3.5 text-sm font-medium text-charcoal focus:border-forest focus:bg-white focus:outline-none"
          />
          {showErrors && validation.errors.checkOut && (
            <p className="flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{validation.errors.checkOut}</span>
            </p>
          )}
        </div>
      </div>

      {/* Automatic Nights Calculation Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-forest/15 bg-ivory/75 px-5 py-4">
        <div className="flex items-center gap-3">
          <Moon className="h-4 w-4 text-botanical" />
          <div className="text-xs sm:text-sm">
            <span className="font-semibold text-forest">
              {formatDisplayDate(state.checkIn)}
            </span>{" "}
            <span className="text-charcoal/60">to</span>{" "}
            <span className="font-semibold text-forest">
              {formatDisplayDate(state.checkOut)}
            </span>
          </div>
        </div>
        <span className="bg-forest px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory">
          {nights > 0
            ? `${nights} ${nights === 1 ? "Night" : "Nights"}`
            : "Invalid Date Range"}
        </span>
      </div>

      {/* Guests & Rooms Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <QuantityField
          id="booking-adults"
          label="Adults"
          sublabel="Ages 13+"
          icon={<Users className="h-4 w-4 text-gold" />}
          value={state.adults}
          min={1}
          max={16}
          onChange={(val) => updateStayDetails({ adults: val })}
        />

        <QuantityField
          id="booking-children"
          label="Children"
          sublabel="Ages 0–12"
          icon={<Users className="h-4 w-4 text-gold" />}
          value={state.children}
          min={0}
          max={12}
          onChange={(val) => updateStayDetails({ children: val })}
        />

        <QuantityField
          id="booking-rooms"
          label="Preferred Rooms"
          sublabel="Minimum 1 room"
          icon={<BedDouble className="h-4 w-4 text-gold" />}
          value={state.requestedRooms}
          min={1}
          max={8}
          onChange={(val) => updateStayDetails({ requestedRooms: val })}
        />
      </div>

      {showErrors && !validation.valid && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Please correct the highlighted travel details before choosing your
            rooms.
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-6">
        <p className="text-xs text-charcoal/65 max-w-md">
          Next, browse both our Premium and Comfort collections to select your
          preferred rooms.
        </p>
        <button
          type="submit"
          className="group inline-flex items-center gap-2.5 bg-forest px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-botanical cursor-pointer"
        >
          <span>Continue to Rooms</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}

function QuantityField({
  id,
  label,
  sublabel,
  icon,
  value,
  min,
  max,
  onChange,
}: {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  value: number;
  min: number;
  max: number;
  onChange: (val: number) => void;
}) {
  return (
    <div className="border border-forest/15 bg-ivory/40 p-4 space-y-3">
      <div className="flex items-center gap-2">
        {icon}
        <div>
          <label
            htmlFor={id}
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
          >
            {label}
          </label>
          <span className="text-[11px] text-charcoal/60">{sublabel}</span>
        </div>
      </div>

      <div className="flex items-center justify-between border border-forest/20 bg-white">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="flex h-10 w-10 items-center justify-center text-forest transition-colors hover:bg-ivory disabled:opacity-35 cursor-pointer"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span
          id={id}
          className="text-sm font-semibold text-charcoal"
          aria-live="polite"
        >
          {value}
        </span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="flex h-10 w-10 items-center justify-center text-forest transition-colors hover:bg-ivory disabled:opacity-35 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
