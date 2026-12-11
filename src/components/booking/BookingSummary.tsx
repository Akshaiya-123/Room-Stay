"use client";

import { useState } from "react";
import {
  CalendarDays,
  Users,
  BedDouble,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  X,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import {
  buildWhatsAppUrl,
  calculateCapacityStatus,
  calculateEstimatedTotal,
  calculateNights,
  formatCurrencyINR,
  formatDisplayDate,
  getSelectedRoomLineItems,
} from "@/lib/booking-utils";
import { siteConfig } from "@/data/site-config";
import { PriceBreakdown } from "@/components/booking/PriceBreakdown";

export function BookingSummary() {
  const { state, setRoomQuantity } = useBooking();
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const nights = calculateNights(state.checkIn, state.checkOut);
  const capacity = calculateCapacityStatus(
    state.selectedRooms,
    state.adults,
    state.children
  );
  const estimatedTotal = calculateEstimatedTotal(state.selectedRooms, nights);
  const lineItems = getSelectedRoomLineItems(
    state.selectedRooms,
    Math.max(1, nights)
  );

  const quickHelpUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}! I have a quick question while planning my Munnar stay.`
  );

  return (
    <aside aria-label="Booking Summary" className="lg:sticky lg:top-24">
      {/* Mobile compact toggle */}
      <div className="lg:hidden border border-forest/20 bg-white mb-6">
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          aria-expanded={mobileExpanded}
          className="flex min-h-[54px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-botanical">
              Stay Summary (Tap to {mobileExpanded ? "hide" : "view"})
            </p>
            <p className="mt-0.5 text-sm font-semibold text-forest">
              {nights > 0 ? `${nights} nights` : "Dates pending"} ·{" "}
              {capacity.totalSelectedRooms}{" "}
              {capacity.totalSelectedRooms === 1 ? "room" : "rooms"} ·{" "}
              {capacity.totalSelectedRooms > 0
                ? formatCurrencyINR(estimatedTotal)
                : "No room selected"}
            </p>
          </div>
          {mobileExpanded ? (
            <ChevronUp className="h-4 w-4 text-forest" />
          ) : (
            <ChevronDown className="h-4 w-4 text-forest" />
          )}
        </button>

        {mobileExpanded && (
          <div className="border-t border-forest/15 p-4 space-y-4">
            <SummaryDetails
              checkIn={state.checkIn}
              checkOut={state.checkOut}
              nights={nights}
              adults={state.adults}
              childrenCount={state.children}
              selectedRoomsCount={capacity.totalSelectedRooms}
              totalCapacity={capacity.totalCapacity}
            />
            {lineItems.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {lineItems.map((item) => (
                  <button
                    key={item.room.id}
                    type="button"
                    onClick={() => setRoomQuantity(item.room.id, 0)}
                    className="inline-flex items-center gap-1.5 border border-forest/20 bg-ivory px-2.5 py-1 text-[11px] font-medium text-forest cursor-pointer"
                  >
                    <span>
                      Remove {item.room.name} ({item.quantity})
                    </span>
                    <X className="h-3 w-3" />
                  </button>
                ))}
              </div>
            )}
            <PriceBreakdown
              selectedRooms={state.selectedRooms}
              nights={nights}
              compact
            />
          </div>
        )}
      </div>

      {/* Desktop full sticky summary */}
      <div className="hidden lg:block border border-forest/15 bg-white p-6 space-y-6 shadow-[0_14px_36px_rgba(24,61,50,0.06)]">
        <div className="border-b border-forest/15 pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-botanical">
            Your Munnar Enquiry
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal text-forest">
            Booking Summary
          </h2>
        </div>

        <SummaryDetails
          checkIn={state.checkIn}
          checkOut={state.checkOut}
          nights={nights}
          adults={state.adults}
          childrenCount={state.children}
          selectedRoomsCount={capacity.totalSelectedRooms}
          totalCapacity={capacity.totalCapacity}
        />

        {lineItems.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {lineItems.map((item) => (
              <button
                key={item.room.id}
                type="button"
                onClick={() => setRoomQuantity(item.room.id, 0)}
                className="inline-flex items-center gap-1.5 border border-forest/15 bg-ivory/80 px-2.5 py-1 text-[11px] font-medium text-forest hover:border-forest cursor-pointer"
              >
                <span>
                  {item.room.name} × {item.quantity}
                </span>
                <X className="h-3 w-3 text-charcoal/60" />
              </button>
            ))}
          </div>
        )}

        <PriceBreakdown
          selectedRooms={state.selectedRooms}
          nights={nights}
          compact
        />

        <div className="border-t border-forest/10 pt-4">
          <a
            href={quickHelpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-botanical hover:text-forest transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-gold" />
            <span>Need help choosing? Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </aside>
  );
}

function SummaryDetails({
  checkIn,
  checkOut,
  nights,
  adults,
  childrenCount,
  selectedRoomsCount,
  totalCapacity,
}: {
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  childrenCount: number;
  selectedRoomsCount: number;
  totalCapacity: number;
}) {
  return (
    <div className="space-y-3 text-xs">
      <div className="flex items-start gap-2.5">
        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        <div className="space-y-0.5">
          <p className="font-semibold text-forest">
            {formatDisplayDate(checkIn)} → {formatDisplayDate(checkOut)}
          </p>
          <p className="text-charcoal/65">
            {nights > 0
              ? `${nights} ${nights === 1 ? "night" : "nights"}`
              : "Choose valid check-in & check-out dates"}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5">
        <Users className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        <div>
          <p className="font-semibold text-forest">
            {adults} {adults === 1 ? "Adult" : "Adults"}
            {childrenCount > 0
              ? `, ${childrenCount} ${
                  childrenCount === 1 ? "Child" : "Children"
                }`
              : ""}
          </p>
          <p className="text-charcoal/65">
            Total {adults + childrenCount}{" "}
            {adults + childrenCount === 1 ? "guest" : "guests"}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5">
        <BedDouble className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        <div>
          <p className="font-semibold text-forest">
            {selectedRoomsCount}{" "}
            {selectedRoomsCount === 1 ? "Room Selected" : "Rooms Selected"}
          </p>
          <p className="text-charcoal/65">
            {selectedRoomsCount > 0
              ? `Combined room capacity: up to ${totalCapacity} guests`
              : "Choose rooms in Step 2"}
          </p>
        </div>
      </div>
    </div>
  );
}
