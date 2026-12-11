"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Users, BedDouble, ArrowRight, Check, Eye } from "lucide-react";
import { RoomOption } from "@/data/rooms";
import { useBooking } from "@/context/BookingContext";
import { formatCurrencyINR } from "@/lib/booking-utils";

interface RoomCardProps {
  room: RoomOption;
  layout?: "featured-horizontal" | "editorial-split" | "compact-editorial";
  reverse?: boolean;
  onQuickView?: (room: RoomOption) => void;
}

export function RoomCard({
  room,
  layout = "compact-editorial",
  reverse = false,
  onQuickView,
}: RoomCardProps) {
  const router = useRouter();
  const { state, bookRoomDirectly } = useBooking();
  const quantity = state.selectedRooms[room.id] || 0;
  const isSelected = quantity > 0;

  const handleBookRoom = () => {
    const nextStep = bookRoomDirectly(room.id, 1);
    router.push(`/booking?step=${nextStep}`);
  };

  const renderActionRow = (compact = false) => (
    <div
      className={`flex flex-wrap items-center gap-3 ${
        compact
          ? "px-6 pb-6 sm:px-7 sm:pb-7 pt-4 border-t border-forest/10"
          : "mt-8 pt-4 border-t border-forest/15"
      }`}
    >
      <button
        type="button"
        onClick={handleBookRoom}
        className="w-full sm:w-auto sm:flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-all hover:bg-botanical active:scale-[0.98] cursor-pointer"
      >
        {isSelected && <Check className="h-3.5 w-3.5 text-gold" />}
        <span>{isSelected ? "Selected · Book Now" : "Book This Room"}</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>

      <Link
        href={`/rooms/${room.slug}`}
        className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-1.5 border border-forest/25 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.13em] text-forest transition-colors hover:border-forest hover:bg-ivory"
      >
        <span>View Details</span>
      </Link>
    </div>
  );

  const quickViewButton = onQuickView ? (
    <button
      type="button"
      onClick={() => onQuickView(room)}
      className="absolute right-4 top-4 z-10 inline-flex min-h-[38px] items-center gap-1.5 bg-ivory/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest shadow-sm transition-colors hover:bg-gold cursor-pointer"
    >
      <Eye className="h-3.5 w-3.5" />
      <span>Quick View</span>
    </button>
  ) : null;

  if (layout === "featured-horizontal") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`group grid grid-cols-1 lg:grid-cols-12 bg-white border overflow-hidden shadow-[0_14px_40px_rgba(24,61,50,0.06)] transition-colors ${
          isSelected ? "border-forest ring-1 ring-forest/25" : "border-forest/15"
        }`}
      >
        <div className="relative aspect-[16/11] lg:aspect-auto lg:min-h-[420px] lg:col-span-7 overflow-hidden bg-sage/20">
          <Image
            src={room.image}
            alt={room.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest/55 via-transparent to-transparent"
          />
          <div className="absolute left-5 top-5 flex items-center gap-2 bg-forest/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-xs">
            <span>{room.collectionTitle}</span>
          </div>
          {quickViewButton}
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-ivory">
            <span className="text-xs uppercase tracking-[0.2em] text-ivory/85">
              {room.featuredEditorialTag}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4 border-b border-forest/10 pb-4">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-forest">
                {room.name}
              </h3>
              <div className="text-right shrink-0">
                <p className="font-serif text-2xl sm:text-3xl text-forest">
                  {formatCurrencyINR(room.pricePerNight)}
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal/65">
                  Per Night
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-charcoal/80">
              {room.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-medium text-botanical">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-gold" />
                Maximum {room.maxOccupancy} Guests
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-4 w-4 text-gold" />
                {room.bedConfiguration}
              </span>
            </div>

            <ul className="flex flex-wrap gap-2 pt-2">
              {room.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="border border-forest/15 bg-ivory/70 px-2.5 py-1 text-[11px] text-charcoal/80"
                >
                  {amenity}
                </li>
              ))}
            </ul>
          </div>

          {renderActionRow(false)}
        </div>
      </motion.article>
    );
  }

  if (layout === "editorial-split") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`group grid grid-cols-1 lg:grid-cols-12 bg-ivory border overflow-hidden transition-colors ${
          isSelected ? "border-forest ring-1 ring-forest/25" : "border-forest/15"
        }`}
      >
        <div
          className={`flex flex-col justify-between p-6 sm:p-8 lg:p-10 lg:col-span-6 ${
            reverse ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-botanical">
                {room.collectionTitle} · {room.featuredEditorialTag}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-forest/15 pb-4">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-forest">
                {room.name}
              </h3>
              <div className="text-left sm:text-right">
                <p className="font-serif text-2xl sm:text-3xl text-forest">
                  {formatCurrencyINR(room.pricePerNight)}
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal/65">
                  Per Night
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-charcoal/80">
              {room.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-medium text-botanical">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-gold" />
                Maximum {room.maxOccupancy} Guests
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-4 w-4 text-gold" />
                {room.bedConfiguration}
              </span>
            </div>

            <ul className="flex flex-wrap gap-2 pt-2">
              {room.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="border border-forest/15 bg-white px-2.5 py-1 text-[11px] text-charcoal/80"
                >
                  {amenity}
                </li>
              ))}
            </ul>
          </div>

          {renderActionRow(false)}
        </div>

        <div
          className={`relative aspect-[16/11] lg:aspect-auto lg:min-h-[390px] lg:col-span-6 overflow-hidden bg-sage/20 ${
            reverse ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <Image
            src={room.image}
            alt={room.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent"
          />
          {quickViewButton}
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col justify-between bg-white border overflow-hidden shadow-[0_12px_32px_rgba(24,61,50,0.05)] transition-colors ${
        isSelected ? "border-forest ring-1 ring-forest/25" : "border-forest/15"
      }`}
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-sage/20">
          <Image
            src={room.image}
            alt={room.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 48vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest/55 via-transparent to-transparent"
          />
          <div className="absolute left-4 top-4 bg-ivory/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest">
            {room.collectionTitle}
          </div>
          {quickViewButton}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-ivory">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gold">
              {room.featuredEditorialTag}
            </span>
            <span className="font-serif text-2xl text-white">
              {formatCurrencyINR(room.pricePerNight)}
              <span className="font-sans text-[11px] font-normal text-ivory/85">
                {" "}
                Per Night
              </span>
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7 space-y-4">
          <h3 className="font-serif text-2xl font-normal text-forest">
            {room.name}
          </h3>

          <p className="text-sm leading-relaxed text-charcoal/80">
            {room.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-botanical pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-gold" />
              Maximum {room.maxOccupancy} Guests
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 text-gold" />
              {room.bedConfiguration}
            </span>
          </div>

          <ul className="flex flex-wrap gap-1.5 pt-1">
            {room.amenities.map((amenity) => (
              <li
                key={amenity}
                className="border border-forest/15 bg-ivory/75 px-2.5 py-1 text-[11px] text-charcoal/80"
              >
                {amenity}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {renderActionRow(true)}
    </motion.article>
  );
}
