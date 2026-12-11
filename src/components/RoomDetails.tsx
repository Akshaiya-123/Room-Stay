"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  Minus,
  Plus,
  Users,
  Sparkles,
} from "lucide-react";
import { RoomOption, roomsData } from "@/data/rooms";
import { siteConfig } from "@/data/site-config";
import { useBooking } from "@/context/BookingContext";
import {
  calculateNights,
  formatCurrencyINR,
  formatDisplayDate,
} from "@/lib/booking-utils";

interface RoomDetailsProps {
  room: RoomOption;
}

export function RoomDetails({ room }: RoomDetailsProps) {
  const router = useRouter();
  const { state, bookRoomDirectly } = useBooking();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState<number>(
    Math.max(1, state.selectedRooms[room.id] || 1)
  );

  const nights = calculateNights(state.checkIn, state.checkOut);
  const otherRooms = roomsData.filter((r) => r.id !== room.id);
  const activePhoto = room.gallery[activeImageIndex] || {
    src: room.image,
    alt: room.imageAlt,
  };

  const handleSelectThisRoom = () => {
    const nextStep = bookRoomDirectly(room.id, quantity);
    router.push(`/booking?step=${nextStep}`);
  };

  return (
    <div className="bg-ivory pt-24 pb-20 sm:pt-28 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb & Back Link */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-forest/15 pb-5"
        >
          <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-charcoal/65">
            <li>
              <Link href="/" className="hover:text-forest transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/#stays"
                className="hover:text-forest transition-colors"
              >
                Explore Stays
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-forest">{room.name}</li>
          </ol>

          <Link
            href="/#stays"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-botanical transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Room Collection</span>
          </Link>
        </nav>

        {/* Main Room Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Gallery Column */}
          <div className="lg:col-span-7 space-y-4">
            <motion.div
              key={activePhoto.src}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="relative aspect-[16/11] w-full overflow-hidden border border-forest/15 bg-sage/20"
            >
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute left-4 top-4 bg-forest/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                {room.collectionTitle}
              </div>
            </motion.div>

            {room.gallery.length > 1 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {room.gallery.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View photo ${idx + 1}: ${photo.alt}`}
                    className={`relative aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                      idx === activeImageIndex
                        ? "border-forest ring-2 ring-gold"
                        : "border-forest/15 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 33vw, 15vw"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <p className="text-[11px] text-charcoal/60 leading-relaxed">
              {siteConfig.disclaimers.imageryNotice}
            </p>
          </div>

          {/* Room Specification & Booking Action Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="space-y-3 border-b border-forest/15 pb-6">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-botanical">
                  {room.collectionTitle} · {room.featuredEditorialTag}
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] text-forest">
                  {room.name}
                </h1>
                <div className="flex flex-wrap items-baseline gap-3 pt-1">
                  <span className="font-serif text-3xl text-forest">
                    {formatCurrencyINR(room.pricePerNight)}
                  </span>
                  <span className="text-xs uppercase tracking-[0.16em] text-charcoal/65">
                    per night · Illustrative demo rate
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-charcoal/85">
                {room.fullDescription}
              </p>

              {/* Key Specs */}
              <div className="grid grid-cols-2 gap-4 border-y border-forest/15 py-5">
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-charcoal/60">
                      Guest Capacity
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-forest">
                      Max {room.maxOccupancy} guests
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <BedDouble className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-charcoal/60">
                      Bed Configuration
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-forest">
                      {room.bedConfiguration}
                    </p>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                  Included Demo Amenities
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-2 text-sm text-charcoal/85"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-botanical" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                  Stay Highlights
                </h2>
                <ul className="space-y-2">
                  {room.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-charcoal/80"
                    >
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Preserved Booking Context & Select Room CTA */}
            <div className="border border-forest/20 bg-white p-6 space-y-5 shadow-[0_14px_34px_rgba(24,61,50,0.06)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-forest/10 pb-3 text-xs text-charcoal/75">
                <span>
                  Current Stay:{" "}
                  <strong className="text-forest">
                    {formatDisplayDate(state.checkIn)}
                  </strong>{" "}
                  →{" "}
                  <strong className="text-forest">
                    {formatDisplayDate(state.checkOut)}
                  </strong>
                </span>
                <span className="font-semibold text-botanical">
                  {nights > 0 ? `${nights} nights` : "Set dates in booking"} ·{" "}
                  {state.adults + state.children} guests
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                    Preferred Room Quantity
                  </p>
                  <p className="text-[11px] text-charcoal/60">
                    Accommodates up to {quantity * room.maxOccupancy} guests
                  </p>
                </div>
                <div className="inline-flex items-center border border-forest/25">
                  <button
                    type="button"
                    aria-label="Decrease room quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="flex h-10 w-10 items-center justify-center text-forest transition-colors hover:bg-ivory disabled:opacity-40 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-charcoal">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase room quantity"
                    onClick={() => setQuantity((q) => Math.min(8, q + 1))}
                    className="flex h-10 w-10 items-center justify-center text-forest transition-colors hover:bg-ivory cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {nights > 0 && (
                <div className="flex items-baseline justify-between border-t border-forest/10 pt-3 text-sm">
                  <span className="text-charcoal/75">
                    Estimated for {quantity}{" "}
                    {quantity === 1 ? "room" : "rooms"} × {nights}{" "}
                    {nights === 1 ? "night" : "nights"}
                  </span>
                  <span className="font-serif text-xl text-forest">
                    {formatCurrencyINR(
                      room.pricePerNight * quantity * nights
                    )}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handleSelectThisRoom}
                className="group flex w-full items-center justify-center gap-2.5 bg-forest px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-botanical cursor-pointer"
              >
                <span>Select This Room</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <p className="text-[11px] leading-relaxed text-charcoal/60">
                {siteConfig.disclaimers.pricingNotice}
              </p>
            </div>
          </div>
        </div>

        {/* Compare Other Rooms */}
        <section className="mt-20 border-t border-forest/15 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-botanical">
                Compare Stays
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-normal text-forest">
                Other Rooms in MIST &amp; MOSS
              </h2>
            </div>
            <Link
              href="/#stays"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-botanical"
            >
              View All Collections
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherRooms.map((other) => (
              <Link
                key={other.id}
                href={`/rooms/${other.slug}`}
                className="group border border-forest/15 bg-white overflow-hidden transition-shadow hover:shadow-[0_12px_30px_rgba(24,61,50,0.08)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-sage/20">
                  <Image
                    src={other.image}
                    alt={other.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-botanical">
                    <span>{other.collectionTitle}</span>
                    <span>Max {other.maxOccupancy} guests</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-xl text-forest group-hover:text-botanical transition-colors">
                      {other.name}
                    </h3>
                    <span className="font-serif text-base text-forest shrink-0">
                      {formatCurrencyINR(other.pricePerNight)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
