"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  Users,
  X,
} from "lucide-react";
import { RoomOption } from "@/data/rooms";
import { siteConfig } from "@/data/site-config";
import { useBooking } from "@/context/BookingContext";
import { formatCurrencyINR } from "@/lib/booking-utils";

interface RoomQuickViewModalProps {
  room: RoomOption | null;
  onClose: () => void;
}

export function RoomQuickViewModal({ room, onClose }: RoomQuickViewModalProps) {
  const router = useRouter();
  const [photoState, setPhotoState] = useState<{
    roomId: string;
    index: number;
  }>({
    roomId: "",
    index: 0,
  });

  const photoIndex =
    room && photoState.roomId === room.id ? photoState.index : 0;

  const setPhotoIndex = useCallback(
    (updater: number | ((prev: number) => number)) => {
      if (!room) return;
      setPhotoState((prev) => {
        const base = prev.roomId === room.id ? prev.index : 0;
        const nextIndex =
          typeof updater === "function" ? updater(base) : updater;
        return { roomId: room.id, index: nextIndex };
      });
    },
    [room]
  );

  const touchStartX = useRef<number | null>(null);
  const { state, bookRoomDirectly } = useBooking();

  useEffect(() => {
    if (!room) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        setPhotoIndex(
          (i) => (i - 1 + room.gallery.length) % room.gallery.length
        );
      }
      if (e.key === "ArrowRight") {
        setPhotoIndex((i) => (i + 1) % room.gallery.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [room, onClose, setPhotoIndex]);

  const activePhoto = room
    ? room.gallery[photoIndex] || { src: room.image, alt: room.imageAlt }
    : null;
  const selectedQty = room ? state.selectedRooms[room.id] || 0 : 0;

  return (
    <AnimatePresence>
      {room && activePhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${room.name} Quick View`}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-forest/75 backdrop-blur-xs sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-white border border-forest/20 shadow-[0_24px_64px_rgba(24,61,50,0.3)] max-h-[92dvh] sm:max-h-[calc(100dvh-2rem)] overflow-y-auto grid grid-cols-1 lg:grid-cols-12"
          >
            <div
              className="relative lg:col-span-7 bg-charcoal"
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const delta =
                  (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                if (Math.abs(delta) > 40 && room.gallery.length > 1) {
                  if (delta < 0) {
                    setPhotoIndex((i) => (i + 1) % room.gallery.length);
                  } else {
                    setPhotoIndex(
                      (i) => (i - 1 + room.gallery.length) % room.gallery.length
                    );
                  }
                }
                touchStartX.current = null;
              }}
            >
              <div className="relative aspect-[16/11] lg:h-full lg:min-h-[420px] w-full">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <div className="absolute left-4 top-4 bg-forest/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {room.collectionTitle}
                </div>

                {room.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIndex(
                          (i) =>
                            (i - 1 + room.gallery.length) % room.gallery.length
                        )
                      }
                      aria-label="Previous room photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center bg-forest/80 text-ivory hover:bg-forest cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIndex((i) => (i + 1) % room.gallery.length)
                      }
                      aria-label="Next room photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center bg-forest/80 text-ivory hover:bg-forest cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">
                      {room.gallery.map((g, idx) => (
                        <button
                          key={g.src}
                          type="button"
                          onClick={() => setPhotoIndex(idx)}
                          aria-label={`Photo ${idx + 1}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === photoIndex
                              ? "w-6 bg-gold"
                              : "w-2 bg-white/60"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-botanical">
                      {room.collectionTitle}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-forest">
                      {room.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close quick view"
                    className="flex h-11 w-11 shrink-0 items-center justify-center border border-forest/20 text-forest hover:bg-ivory cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-baseline gap-2 border-y border-forest/15 py-3">
                  <span className="font-serif text-2xl text-forest">
                    {formatCurrencyINR(room.pricePerNight)}
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em] text-charcoal/65">
                    Per Night (Demo Estimate)
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-charcoal/85">
                  {room.fullDescription}
                </p>

                <div className="flex flex-wrap gap-4 text-xs font-medium text-botanical">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-gold" />
                    Maximum {room.maxOccupancy} Guests
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BedDouble className="h-4 w-4 text-gold" />
                    {room.bedConfiguration}
                  </span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                  {room.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-1.5 text-xs text-charcoal/80"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-botanical" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-[11px] text-charcoal/60 leading-relaxed">
                  {siteConfig.disclaimers.imageryNotice}
                </p>
              </div>

              <div className="space-y-3 border-t border-forest/15 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    const nextStep = bookRoomDirectly(room.id, 1);
                    onClose();
                    router.push(`/booking?step=${nextStep}`);
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-botanical transition-colors cursor-pointer"
                >
                  {selectedQty > 0 && <Check className="h-4 w-4 text-gold" />}
                  <span>
                    {selectedQty > 0
                      ? "Selected · Continue Booking"
                      : "Book This Room"}
                  </span>
                </button>

                <Link
                  href={`/rooms/${room.slug}`}
                  onClick={onClose}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-forest/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:bg-ivory transition-colors"
                >
                  <span>Open Full Room Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
