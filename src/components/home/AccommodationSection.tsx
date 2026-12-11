"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { roomCollections, RoomOption, roomsData } from "@/data/rooms";
import { RoomCard } from "@/components/home/RoomCard";
import { RoomQuickViewModal } from "@/components/home/RoomQuickViewModal";
import { siteConfig } from "@/data/site-config";
import { formatCurrencyINR } from "@/lib/booking-utils";
import { useBooking } from "@/context/BookingContext";

type CategoryFilter = "all" | "premium" | "comfort";
type SortOption = "featured" | "price-asc" | "price-desc";

export function AccommodationSection() {
  const router = useRouter();
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [showCompare, setShowCompare] = useState(false);
  const [quickViewRoom, setQuickViewRoom] = useState<RoomOption | null>(null);

  const { bookRoomDirectly } = useBooking();

  const filteredRooms = useMemo(() => {
    let list = [...roomsData];
    if (categoryFilter !== "all") {
      list = list.filter((r) => r.category === categoryFilter);
    }
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.pricePerNight - a.pricePerNight);
    }
    return list;
  }, [categoryFilter, sortBy]);

  const premiumRooms = filteredRooms.filter((r) => r.category === "premium");
  const comfortRooms = filteredRooms.filter((r) => r.category === "comfort");

  const premiumInfo = roomCollections.premium;
  const comfortInfo = roomCollections.comfort;

  const handleBookFromCompare = (room: RoomOption) => {
    const nextStep = bookRoomDirectly(room.id, 1);
    router.push(`/booking?step=${nextStep}`);
  };

  return (
    <section
      id="stays"
      className="scroll-mt-24 py-16 sm:py-24 bg-white border-y border-forest/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-forest/15 pb-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-botanical">
              Curated Accommodation in Munnar
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.12] text-forest">
              Stay Your Way. Explore Munnar.
            </h2>
          </div>
          <div className="max-w-md space-y-2">
            <p className="text-sm sm:text-base leading-relaxed text-charcoal/80">
              Whether you are looking for an elevated mountain escape or a
              comfortable stay within your budget, compare rooms below and tap{" "}
              <strong className="text-forest">Book This Room</strong> to begin.
            </p>
          </div>
        </div>

        {/* Clean Single-Row Discovery Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter accommodation collections"
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { key: "all", label: "All Rooms (4)" },
                { key: "premium", label: "Premium · ₹3,999–₹4,999" },
                { key: "comfort", label: "Comfort · ₹1,799–₹2,499" },
              ] as const
            ).map((tab) => {
              const active = categoryFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setCategoryFilter(tab.key)}
                  className={`min-h-[44px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? "border-forest bg-forest text-ivory"
                      : "border-forest/20 bg-ivory/60 text-forest hover:border-forest"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 border border-forest/20 bg-ivory/50 px-3 min-h-[44px]">
              <ArrowUpDown className="h-3.5 w-3.5 text-botanical" />
              <label htmlFor="room-sort-select" className="sr-only">
                Sort rooms by price
              </label>
              <select
                id="room-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs font-semibold text-forest focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <button
              type="button"
              aria-expanded={showCompare}
              onClick={() => setShowCompare((prev) => !prev)}
              className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                showCompare
                  ? "border-botanical bg-botanical text-ivory"
                  : "border-forest/25 bg-white text-forest hover:bg-ivory"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>
                {showCompare ? "Hide Comparison" : "Compare Side-by-Side"}
              </span>
            </button>
          </div>
        </div>

        {/* Responsive Side-by-Side Comparison */}
        <AnimatePresence>
          {showCompare && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              {/* Mobile Responsive Comparison Cards (< md) */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
                {roomsData.map((room) => (
                  <div
                    key={room.id}
                    className="border border-forest/15 bg-ivory/60 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-forest/10 pb-2.5">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-botanical">
                          {room.collectionTitle}
                        </span>
                        <h3 className="font-serif text-lg text-forest">
                          {room.name}
                        </h3>
                      </div>
                      <span className="font-serif text-lg text-forest shrink-0">
                        {formatCurrencyINR(room.pricePerNight)}
                      </span>
                    </div>
                    <dl className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <dt className="text-charcoal/60">Capacity</dt>
                        <dd className="font-semibold text-forest">
                          Maximum {room.maxOccupancy} Guests
                        </dd>
                      </div>
                      <div>
                        <dt className="text-charcoal/60">Bed</dt>
                        <dd className="font-semibold text-forest">
                          {room.bedConfiguration}
                        </dd>
                      </div>
                    </dl>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleBookFromCompare(room)}
                        className="flex-1 min-h-[42px] bg-forest px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ivory cursor-pointer"
                      >
                        Book This Room
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuickViewRoom(room)}
                        className="min-h-[42px] border border-forest/25 bg-white px-3 py-2 text-xs font-semibold text-forest cursor-pointer"
                      >
                        Quick View
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Comparison Table (md+) */}
              <div className="hidden md:block mt-6 border border-forest/15 bg-ivory/60 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-forest/15 bg-forest text-ivory text-[11px] uppercase tracking-[0.16em]">
                      <th className="px-4 py-3.5 font-semibold">Room</th>
                      <th className="px-4 py-3.5 font-semibold">Collection</th>
                      <th className="px-4 py-3.5 font-semibold">Per Night</th>
                      <th className="px-4 py-3.5 font-semibold">Capacity</th>
                      <th className="px-4 py-3.5 font-semibold">Bed Type</th>
                      <th className="px-4 py-3.5 font-semibold text-right">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-forest/10 bg-white">
                    {roomsData.map((room) => (
                      <tr key={room.id} className="hover:bg-ivory/40">
                        <td className="px-4 py-3.5 font-serif text-base text-forest">
                          <button
                            type="button"
                            onClick={() => setQuickViewRoom(room)}
                            className="hover:underline underline-offset-4 text-left cursor-pointer"
                          >
                            {room.name}
                          </button>
                        </td>
                        <td className="px-4 py-3.5 text-xs uppercase tracking-[0.12em] text-botanical font-semibold">
                          {room.collectionTitle}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-forest">
                          {formatCurrencyINR(room.pricePerNight)}
                        </td>
                        <td className="px-4 py-3.5 text-charcoal/80">
                          Maximum {room.maxOccupancy} Guests
                        </td>
                        <td className="px-4 py-3.5 text-charcoal/80">
                          {room.bedConfiguration}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => handleBookFromCompare(room)}
                            className="min-h-[38px] bg-forest px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-botanical cursor-pointer"
                          >
                            Book This Room
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* A. PREMIUM COLLECTION */}
        {premiumRooms.length > 0 && (
          <div
            id="premium-collection"
            className="scroll-mt-24 mt-12 space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65 }}
              className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-forest text-ivory overflow-hidden"
            >
              <div className="p-8 sm:p-10 lg:p-12 lg:col-span-5 space-y-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  {premiumInfo.label}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-ivory">
                  {premiumInfo.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-ivory/80">
                  {premiumInfo.description}
                </p>
                <div className="pt-2">
                  <Link
                    href="/booking?step=2"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold hover:text-ivory transition-colors"
                  >
                    <span>Compare &amp; Book Premium Rooms</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] lg:col-span-7 overflow-hidden">
                <Image
                  src={premiumInfo.image}
                  alt={premiumInfo.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="space-y-8">
              {premiumRooms.map((room, idx) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  layout={idx === 0 ? "featured-horizontal" : "editorial-split"}
                  reverse={idx !== 0}
                  onQuickView={setQuickViewRoom}
                />
              ))}
            </div>
          </div>
        )}

        {/* B. COMFORT COLLECTION */}
        {comfortRooms.length > 0 && (
          <div
            id="comfort-collection"
            className={`scroll-mt-24 space-y-8 ${
              premiumRooms.length > 0 ? "mt-20" : "mt-12"
            }`}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65 }}
              className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-botanical text-ivory overflow-hidden"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] lg:col-span-7 overflow-hidden order-2 lg:order-1">
                <Image
                  src={comfortInfo.image}
                  alt={comfortInfo.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 sm:p-10 lg:p-12 lg:col-span-5 space-y-4 order-1 lg:order-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  {comfortInfo.label}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-ivory">
                  {comfortInfo.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-ivory/85">
                  {comfortInfo.description}
                </p>
                <div className="pt-2">
                  <Link
                    href="/booking?step=2"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold hover:text-ivory transition-colors"
                  >
                    <span>Compare &amp; Book Comfort Rooms</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {comfortRooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  layout="compact-editorial"
                  onQuickView={setQuickViewRoom}
                />
              ))}
            </div>
          </div>
        )}

        {/* Representative Note */}
        <p className="mt-10 border-t border-forest/10 pt-5 text-xs text-charcoal/65 leading-relaxed">
          {siteConfig.disclaimers.imageryNotice}{" "}
          {siteConfig.disclaimers.pricingNotice}
        </p>
      </div>

      {/* Accessible Quick View Modal */}
      <RoomQuickViewModal
        room={quickViewRoom}
        onClose={() => setQuickViewRoom(null)}
      />
    </section>
  );
}
