"use client";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Edit3,
  Minus,
  Plus,
  Users,
  AlertTriangle,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import {
  BookingStep,
  calculateCapacityStatus,
  calculateNights,
  formatCurrencyINR,
  formatDisplayDate,
  getSelectedRoomLineItems,
} from "@/lib/booking-utils";
import { siteConfig } from "@/data/site-config";

interface BookingReviewStepProps {
  onBack: () => void;
  onNext: () => void;
  onEditStep: (step: BookingStep) => void;
}

export function BookingReviewStep({
  onBack,
  onNext,
  onEditStep,
}: BookingReviewStepProps) {
  const { state, setRoomQuantity } = useBooking();

  const nights = calculateNights(state.checkIn, state.checkOut);
  const lineItems = getSelectedRoomLineItems(state.selectedRooms, nights);
  const capacity = calculateCapacityStatus(
    state.selectedRooms,
    state.adults,
    state.children
  );
  const totalEstimated = lineItems.reduce(
    (sum, item) => sum + item.subtotal,
    0
  );

  return (
    <div className="border border-forest/15 bg-white p-6 sm:p-8 lg:p-10 space-y-8">
      <div className="space-y-2 border-b border-forest/10 pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-botanical">
          Step 03 · Review Booking
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-forest">
          Your Stay, Your Way.
        </h2>
        <p className="text-sm text-charcoal/75">
          Double-check your dates, guest count, and room breakdown below before
          entering your contact details.
        </p>
      </div>

      {/* Stay & Guests Review Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="border border-forest/15 bg-ivory/50 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-botanical">
              <CalendarDays className="h-4 w-4 text-gold" />
              <span>Stay Dates</span>
            </span>
            <button
              type="button"
              onClick={() => onEditStep(1)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-botanical cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Edit Dates</span>
            </button>
          </div>
          <div className="space-y-1 text-sm">
            <p className="text-charcoal/75">
              Check-in:{" "}
              <strong className="text-forest">
                {formatDisplayDate(state.checkIn)}
              </strong>
            </p>
            <p className="text-charcoal/75">
              Check-out:{" "}
              <strong className="text-forest">
                {formatDisplayDate(state.checkOut)}
              </strong>
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-botanical pt-1">
              Total Nights: {nights}
            </p>
          </div>
        </div>

        <div className="border border-forest/15 bg-ivory/50 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-botanical">
              <Users className="h-4 w-4 text-gold" />
              <span>Guests &amp; Rooms</span>
            </span>
            <button
              type="button"
              onClick={() => onEditStep(1)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-botanical cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Edit Guests</span>
            </button>
          </div>
          <div className="space-y-1 text-sm">
            <p className="text-charcoal/75">
              Adults: <strong className="text-forest">{state.adults}</strong> ·
              Children:{" "}
              <strong className="text-forest">{state.children}</strong>
            </p>
            <p className="text-charcoal/75">
              Total Selected Rooms:{" "}
              <strong className="text-forest">
                {capacity.totalSelectedRooms}
              </strong>
            </p>
            <p className="text-xs text-botanical pt-1">
              Combined max capacity: {capacity.totalCapacity} guests
            </p>
          </div>
        </div>
      </div>

      {/* Selected Room Subtotals */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest/15 pb-3">
          <h3 className="font-serif text-2xl text-forest">
            Selected Rooms &amp; Price Breakdown
          </h3>
          <button
            type="button"
            onClick={() => onEditStep(2)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-botanical hover:text-forest cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>Change Room Selection</span>
          </button>
        </div>

        {lineItems.length === 0 ? (
          <div className="border border-dashed border-forest/25 bg-ivory/60 p-6 text-center space-y-3">
            <p className="text-sm text-charcoal/80">
              No rooms are currently selected in your stay enquiry.
            </p>
            <button
              type="button"
              onClick={() => onEditStep(2)}
              className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-botanical cursor-pointer"
            >
              Select Rooms
            </button>
          </div>
        ) : (
          <div className="divide-y divide-forest/10 border border-forest/15">
            {lineItems.map((item) => (
              <div
                key={item.room.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 bg-white"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <h4 className="font-serif text-xl text-forest">
                      {item.room.name}
                    </h4>
                    <span className="border border-forest/20 bg-ivory px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-botanical">
                      {item.room.categoryLabel}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal/70">
                    {formatCurrencyINR(item.room.pricePerNight)} ×{" "}
                    {item.quantity} {item.quantity === 1 ? "room" : "rooms"} ×{" "}
                    {nights} {nights === 1 ? "night" : "nights"}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5">
                  <div className="inline-flex items-center border border-forest/20">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.room.name} quantity`}
                      onClick={() =>
                        setRoomQuantity(item.room.id, item.quantity - 1)
                      }
                      className="flex h-8 w-8 items-center justify-center text-forest hover:bg-ivory cursor-pointer"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-xs font-semibold text-forest">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.room.name} quantity`}
                      onClick={() =>
                        setRoomQuantity(
                          item.room.id,
                          Math.min(8, item.quantity + 1)
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center text-forest hover:bg-ivory cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  <p className="font-serif text-xl text-forest min-w-[90px] text-right">
                    {formatCurrencyINR(item.subtotal)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Total & Estimate Notice */}
      <div className="border border-forest/20 bg-ivory p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
              Estimated Room Total
            </p>
            <p className="text-xs text-charcoal/70 mt-0.5">
              Based on {capacity.totalSelectedRooms}{" "}
              {capacity.totalSelectedRooms === 1 ? "room" : "rooms"} for{" "}
              {nights} {nights === 1 ? "night" : "nights"}
            </p>
          </div>
          <p className="font-serif text-3xl sm:text-4xl text-forest">
            {formatCurrencyINR(totalEstimated)}
          </p>
        </div>

        <p className="border-t border-forest/15 pt-3 text-xs leading-relaxed text-charcoal/80">
          {siteConfig.disclaimers.pricingNotice}
        </p>
      </div>

      {!capacity.isValid && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{capacity.message}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 border border-forest/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:bg-ivory cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Rooms</span>
        </button>

        <button
          type="button"
          disabled={!capacity.isValid}
          onClick={onNext}
          className="group inline-flex items-center gap-2.5 bg-forest px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-botanical disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
        >
          <span>Continue to Guest Details</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}
