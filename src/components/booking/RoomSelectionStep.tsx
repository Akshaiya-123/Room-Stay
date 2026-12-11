"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  CheckCircle2,
  Minus,
  Plus,
  Sparkles,
  Users,
} from "lucide-react";
import {
  getRoomsByCategory,
  roomCollections,
  RoomOption,
  roomsData,
} from "@/data/rooms";
import { useBooking } from "@/context/BookingContext";
import { useToast } from "@/context/ToastContext";
import {
  calculateCapacityStatus,
  calculateNights,
  formatCurrencyINR,
} from "@/lib/booking-utils";

interface RoomSelectionStepProps {
  onBack: () => void;
  onNext: () => void;
}

type StepFilter = "all" | "premium" | "comfort";

export function RoomSelectionStep({ onBack, onNext }: RoomSelectionStepProps) {
  const { state, setRoomQuantity } = useBooking();
  const { showToast } = useToast();
  const [attemptedProceed, setAttemptedProceed] = useState(false);
  const [filter, setFilter] = useState<StepFilter>("all");

  const premiumRooms = getRoomsByCategory("premium");
  const comfortRooms = getRoomsByCategory("comfort");
  const nights = Math.max(1, calculateNights(state.checkIn, state.checkOut));
  const capacity = calculateCapacityStatus(
    state.selectedRooms,
    state.adults,
    state.children
  );

  const totalGuests = state.adults + state.children;
  const neededRoomsCount = Math.ceil(totalGuests / 2);

  const handleSuggestForGroup = () => {
    const suggestedRoom =
      roomsData.find((r) => r.id === "cozy-valley-room") || roomsData[0];
    setRoomQuantity(suggestedRoom.id, neededRoomsCount);
    setAttemptedProceed(false);
    showToast(
      `Selected ${neededRoomsCount} × ${suggestedRoom.name} for ${totalGuests} guests.`
    );
  };

  const handleContinue = () => {
    if (!capacity.isValid) {
      setAttemptedProceed(true);
      return;
    }
    setAttemptedProceed(false);
    onNext();
  };

  const renderCapacityBanner = () => (
    <div
      role="status"
      className={`flex flex-wrap items-center justify-between gap-3 border px-4 py-3.5 text-xs sm:text-sm ${
        capacity.isValid
          ? "border-botanical/30 bg-ivory text-forest"
          : attemptedProceed
          ? "border-red-300 bg-red-50 text-red-900"
          : "border-gold/60 bg-ivory/75 text-charcoal"
      }`}
    >
      <div className="flex items-start gap-3">
        {capacity.isValid ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
        ) : (
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        )}
        <p className="font-medium">{capacity.message}</p>
      </div>

      {!capacity.isValid && (
        <div className="flex flex-wrap items-center gap-3">
          {totalGuests > 2 && (
            <button
              type="button"
              onClick={handleSuggestForGroup}
              className="inline-flex min-h-[38px] items-center gap-1.5 bg-forest px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory hover:bg-botanical cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Suggest {neededRoomsCount} Rooms</span>
            </button>
          )}
          <button
            type="button"
            onClick={onBack}
            className="min-h-[38px] text-xs font-semibold uppercase tracking-[0.14em] text-forest underline underline-offset-4 hover:text-botanical cursor-pointer"
          >
            Adjust Guests
          </button>
        </div>
      )}
    </div>
  );

  const showPremium = filter === "all" || filter === "premium";
  const showComfort = filter === "all" || filter === "comfort";

  return (
    <div className="border border-forest/15 bg-white p-6 sm:p-8 lg:p-10 space-y-8">
      <div className="space-y-2 border-b border-forest/10 pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-botanical">
          Step 02 · Choose Rooms
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-forest">
          Find the Room That Fits Your Trip.
        </h2>
        <p className="text-sm text-charcoal/75">
          Tap <strong className="text-forest">Select This Room</strong> on one
          or more options below for your party of{" "}
          <strong className="text-forest">
            {totalGuests} {totalGuests === 1 ? "guest" : "guests"}
          </strong>
          . Selected rooms are enquiry preferences until availability is
          confirmed on WhatsApp.
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-3">
          {(
            [
              { key: "all", label: `All Rooms (${roomsData.length})` },
              { key: "premium", label: `Premium (${premiumRooms.length})` },
              { key: "comfort", label: `Comfort (${comfortRooms.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                filter === tab.key
                  ? "border-forest bg-forest text-ivory"
                  : "border-forest/20 bg-ivory/50 text-forest hover:border-forest"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Capacity Indicator Banner (Top) */}
      {renderCapacityBanner()}

      {/* Premium Collection */}
      {showPremium && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-forest/15 pb-2">
            <h3 className="font-serif text-2xl text-forest">
              {roomCollections.premium.title}
            </h3>
            <span className="text-[11px] uppercase tracking-[0.16em] text-botanical">
              Elevated Comfort &amp; Views
            </span>
          </div>
          <div className="space-y-4">
            {premiumRooms.map((room) => (
              <BookingRoomRow
                key={room.id}
                room={room}
                quantity={state.selectedRooms[room.id] || 0}
                nights={nights}
                onChangeQuantity={(qty) => {
                  const prevQty = state.selectedRooms[room.id] || 0;
                  setAttemptedProceed(false);
                  setRoomQuantity(room.id, qty);
                  if (prevQty === 0 && qty > 0) {
                    showToast(`Added ${room.name} to your stay.`);
                  } else if (qty === 0 && prevQty > 0) {
                    showToast(`Removed ${room.name}.`, "info");
                  }
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Comfort Collection */}
      {showComfort && (
        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-forest/15 pb-2">
            <h3 className="font-serif text-2xl text-forest">
              {roomCollections.comfort.title}
            </h3>
            <span className="text-[11px] uppercase tracking-[0.16em] text-botanical">
              Thoughtful Value Stays
            </span>
          </div>
          <div className="space-y-4">
            {comfortRooms.map((room) => (
              <BookingRoomRow
                key={room.id}
                room={room}
                quantity={state.selectedRooms[room.id] || 0}
                nights={nights}
                onChangeQuantity={(qty) => {
                  const prevQty = state.selectedRooms[room.id] || 0;
                  setAttemptedProceed(false);
                  setRoomQuantity(room.id, qty);
                  if (prevQty === 0 && qty > 0) {
                    showToast(`Added ${room.name} to your stay.`);
                  } else if (qty === 0 && prevQty > 0) {
                    showToast(`Removed ${room.name}.`, "info");
                  }
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Repeated Capacity / Validation Status right above CTA */}
      {renderCapacityBanner()}

      {/* Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[46px] inline-flex items-center gap-2 border border-forest/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:bg-ivory cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Edit Dates &amp; Guests</span>
        </button>

        <button
          type="button"
          onClick={handleContinue}
          className={`group min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-all active:scale-[0.98] cursor-pointer ${
            capacity.isValid
              ? "bg-forest text-ivory hover:bg-botanical"
              : "bg-forest/60 text-ivory hover:bg-forest/80"
          }`}
        >
          <span>Continue to Details &amp; Review</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}

function BookingRoomRow({
  room,
  quantity,
  nights,
  onChangeQuantity,
}: {
  room: RoomOption;
  quantity: number;
  nights: number;
  onChangeQuantity: (qty: number) => void;
}) {
  const isSelected = quantity > 0;

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-12 border transition-colors ${
        isSelected
          ? "border-forest bg-ivory/45 shadow-[0_6px_22px_rgba(24,61,50,0.06)]"
          : "border-forest/15 bg-white"
      }`}
    >
      <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[200px] md:col-span-4 overflow-hidden bg-sage/20">
        <Image
          src={room.image}
          alt={room.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 28vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 bg-forest/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
          {room.collectionTitle}
        </span>
      </div>

      <div className="p-5 sm:p-6 md:col-span-8 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h4 className="font-serif text-xl sm:text-2xl text-forest">
                {room.name}
              </h4>
              <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-botanical">
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-gold" />
                  Maximum {room.maxOccupancy} Guests
                </span>
                <span className="inline-flex items-center gap-1">
                  <BedDouble className="h-3.5 w-3.5 text-gold" />
                  {room.bedConfiguration}
                </span>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="font-serif text-xl sm:text-2xl text-forest">
                {formatCurrencyINR(room.pricePerNight)}
              </p>
              <p className="text-[11px] text-charcoal/60">Per Night</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-charcoal/80">
            {room.shortDescription}
          </p>

          <ul className="flex flex-wrap gap-1.5">
            {room.amenities.map((amenity) => (
              <li
                key={amenity}
                className="border border-forest/15 bg-white px-2 py-0.5 text-[11px] text-charcoal/75"
              >
                {amenity}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-3.5">
          <Link
            href={`/rooms/${room.slug}`}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-botanical underline-offset-4 hover:underline py-2"
          >
            View Room Details
          </Link>

          <div className="flex items-center gap-3">
            {quantity > 0 ? (
              <>
                <span className="text-xs font-semibold text-forest">
                  {formatCurrencyINR(room.pricePerNight * quantity * nights)} est.
                </span>
                <div className="inline-flex items-center border border-forest bg-white">
                  <button
                    type="button"
                    aria-label={`Remove one ${room.name}`}
                    onClick={() => onChangeQuantity(Math.max(0, quantity - 1))}
                    className="flex h-11 w-11 items-center justify-center text-forest transition-colors hover:bg-ivory cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span
                    aria-label={`${room.name} quantity`}
                    className="px-3 text-center text-xs font-semibold text-forest whitespace-nowrap"
                  >
                    <Check className="inline h-3.5 w-3.5 mr-1 text-botanical" />
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Add one ${room.name}`}
                    onClick={() => onChangeQuantity(Math.min(8, quantity + 1))}
                    className="flex h-11 w-11 items-center justify-center text-forest transition-colors hover:bg-ivory cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onChangeQuantity(1)}
                className="min-h-[44px] inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-all hover:bg-botanical active:scale-[0.98] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Select This Room</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
