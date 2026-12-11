"use client";

import React, { useState } from "react";
import {
  CalendarDays,
  Users,
  Minus,
  Plus,
  ArrowRight,
  AlertCircle,
  Moon,
  CheckCircle2,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { useToast } from "@/context/ToastContext";
import { DateRangePickerModal } from "@/components/DateRangePickerModal";
import {
  addDaysToDateString,
  calculateCapacityStatus,
  calculateNights,
  formatDisplayDate,
  getLocalDateString,
  getSelectedRoomLineItems,
  validateStayDetails,
} from "@/lib/booking-utils";

interface StayDetailsStepProps {
  onContinue: (targetStep: 2 | 3) => void;
}

const STAY_PRESETS = [1, 2, 3, 5];

export function StayDetailsStep({ onContinue }: StayDetailsStepProps) {
  const { state, updateStayDetails } = useBooking();
  const { showToast } = useToast();
  const [showErrors, setShowErrors] = useState(false);
  const [dateModalOpen, setDateModalOpen] = useState(false);

  const todayStr = getLocalDateString(0);
  const validation = validateStayDetails(
    state.checkIn,
    state.checkOut,
    state.adults,
    state.children
  );
  const nights = calculateNights(state.checkIn, state.checkOut);
  const selectedItems = getSelectedRoomLineItems(
    state.selectedRooms,
    Math.max(1, nights)
  );
  const capacityStatus = calculateCapacityStatus(
    state.selectedRooms,
    state.adults,
    state.children
  );

  const handleApplyDates = (nextIn: string, nextOut: string) => {
    setShowErrors(false);
    updateStayDetails({
      checkIn: nextIn,
      checkOut: nextOut,
      hasConfirmedDates: true,
    });
    const count = calculateNights(nextIn, nextOut);
    if (count > 0) {
      showToast(
        `Dates updated for ${count} ${count === 1 ? "night" : "nights"}.`,
        "info"
      );
    }
  };

  const applyNightPreset = (presetNights: number) => {
    const baseCheckIn =
      state.checkIn && state.checkIn >= todayStr ? state.checkIn : todayStr;
    updateStayDetails({
      checkIn: baseCheckIn,
      checkOut: addDaysToDateString(baseCheckIn, presetNights),
      hasConfirmedDates: true,
    });
    setShowErrors(false);
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validation.valid) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    updateStayDetails({ hasConfirmedDates: true });
    // Skip room selection if user already picked room(s) covering their guests!
    onContinue(capacityStatus.isValid ? 3 : 2);
  };

  return (
    <form
      onSubmit={handleContinue}
      noValidate
      className="border border-forest/15 bg-white p-6 sm:p-8 lg:p-10 space-y-7"
    >
      <div className="space-y-2 border-b border-forest/10 pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-botanical">
          Step 01 · Dates &amp; Guests
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-forest">
          When Are You Visiting Munnar?
        </h2>
        <p className="text-sm text-charcoal/75">
          Confirm your travel dates and guest count so we can calculate your
          nights and estimated stay total.
        </p>
      </div>

      {/* Show clear reassurance if user arrived by clicking Book This Room */}
      {selectedItems.length > 0 && (
        <div className="flex items-start gap-3 border border-botanical/30 bg-ivory/75 px-4 py-3.5 text-xs sm:text-sm text-forest">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
          <div>
            <p className="font-semibold">
              Room Selected:{" "}
              {selectedItems
                .map((i) => `${i.room.name}${i.quantity > 1 ? ` × ${i.quantity}` : ""}`)
                .join(", ")}
            </p>
            <p className="text-xs text-charcoal/75 mt-0.5">
              {capacityStatus.isValid
                ? "Confirm your dates below to jump straight to your guest details and WhatsApp enquiry."
                : "Confirm your dates below, then add one more room for your guest count."}
            </p>
          </div>
        </div>
      )}

      {/* Interactive Date Picker Triggers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <button
          type="button"
          onClick={() => setDateModalOpen(true)}
          className="border border-forest/25 bg-ivory/40 p-4 text-left transition-colors hover:border-forest hover:bg-white cursor-pointer"
        >
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-botanical">
            <CalendarDays className="h-4 w-4 text-gold" />
            <span>Check-in Date</span>
          </span>
          <span className="mt-2 block text-base font-semibold text-forest">
            {formatDisplayDate(state.checkIn)}
          </span>
          <span className="mt-1 block text-xs text-charcoal/65">
            Tap to change date
          </span>
          {showErrors && validation.errors.checkIn && (
            <span className="mt-2 flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{validation.errors.checkIn}</span>
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setDateModalOpen(true)}
          className="border border-forest/25 bg-ivory/40 p-4 text-left transition-colors hover:border-forest hover:bg-white cursor-pointer"
        >
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-botanical">
            <CalendarDays className="h-4 w-4 text-gold" />
            <span>Check-out Date</span>
          </span>
          <span className="mt-2 block text-base font-semibold text-forest">
            {formatDisplayDate(state.checkOut)}
          </span>
          <span className="mt-1 block text-xs text-charcoal/65">
            Tap to change date
          </span>
          {showErrors && validation.errors.checkOut && (
            <span className="mt-2 flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{validation.errors.checkOut}</span>
            </span>
          )}
        </button>
      </div>

      {/* Automatic Nights Calculation Strip + Quick Presets */}
      <div className="border border-forest/15 bg-ivory/75 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Moon className="h-4 w-4 text-botanical shrink-0" />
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

        <div className="flex flex-wrap items-center gap-2 border-t border-forest/10 pt-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/65 mr-1">
            Quick Length:
          </span>
          {STAY_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => applyNightPreset(preset)}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                nights === preset
                  ? "border-forest bg-forest text-ivory"
                  : "border-forest/20 bg-white text-forest hover:border-forest"
              }`}
            >
              {preset} {preset === 1 ? "Night" : "Nights"}
            </button>
          ))}
        </div>
      </div>

      {/* Guests Controls (Adults & Children only — no confusing room count guess) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
      </div>

      {showErrors && !validation.valid && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Please select a check-out date later than your check-in date to
            continue.
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-6">
        <p className="text-xs text-charcoal/65">
          {capacityStatus.isValid
            ? "Next: Enter your contact details & send via WhatsApp."
            : "Next: Choose your preferred Munnar rooms."}
        </p>
        <button
          type="submit"
          className="group min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-forest px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-all hover:bg-botanical active:scale-[0.98] cursor-pointer"
        >
          <span>
            {capacityStatus.isValid
              ? "Continue to Details & Review"
              : "Continue to Rooms"}
          </span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>

      <DateRangePickerModal
        isOpen={dateModalOpen}
        initialCheckIn={state.checkIn}
        initialCheckOut={state.checkOut}
        onClose={() => setDateModalOpen(false)}
        onApply={handleApplyDates}
      />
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
          className="flex h-11 w-11 items-center justify-center text-forest transition-colors hover:bg-ivory disabled:opacity-35 cursor-pointer"
        >
          <Minus className="h-4 w-4" />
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
          className="flex h-11 w-11 items-center justify-center text-forest transition-colors hover:bg-ivory disabled:opacity-35 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
