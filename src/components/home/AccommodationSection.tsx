"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getRoomsByCategory, roomCollections } from "@/data/rooms";
import { RoomCard } from "@/components/home/RoomCard";
import { siteConfig } from "@/data/site-config";

export function AccommodationSection() {
  const premiumRooms = getRoomsByCategory("premium");
  const comfortRooms = getRoomsByCategory("comfort");

  const premiumInfo = roomCollections.premium;
  const comfortInfo = roomCollections.comfort;

  return (
    <section
      id="stays"
      className="py-20 sm:py-28 bg-white border-y border-forest/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-forest/15 pb-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-botanical">
              Curated Accommodation in Munnar
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.12] text-forest">
              Stay Your Way. Explore Munnar.
            </h2>
          </div>
          <div className="max-w-md space-y-3">
            <p className="text-sm sm:text-base leading-relaxed text-charcoal/80">
              Whether you are looking for an elevated mountain escape or a
              comfortable stay within your budget, find a room that suits your
              journey.
            </p>
            <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal/55">
              Illustrative demo rates · Representative photography
            </p>
          </div>
        </div>

        {/* A. PREMIUM COLLECTION */}
        <div id="premium-collection" className="mt-16 space-y-10">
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
                  <span>Enquire About Premium Stays</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] lg:col-span-7 overflow-hidden">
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
            {premiumRooms[0] && (
              <RoomCard
                room={premiumRooms[0]}
                layout="featured-horizontal"
              />
            )}
            {premiumRooms[1] && (
              <RoomCard
                room={premiumRooms[1]}
                layout="editorial-split"
                reverse
              />
            )}
          </div>
        </div>

        {/* B. COMFORT COLLECTION */}
        <div id="comfort-collection" className="mt-24 space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-botanical text-ivory overflow-hidden"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] lg:col-span-7 overflow-hidden order-2 lg:order-1">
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
                  <span>Enquire About Comfort Stays</span>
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
              />
            ))}
          </div>
        </div>

        {/* Representative Note */}
        <p className="mt-10 border-t border-forest/10 pt-5 text-xs text-charcoal/65 leading-relaxed">
          {siteConfig.disclaimers.imageryNotice}{" "}
          {siteConfig.disclaimers.pricingNotice}
        </p>
      </div>
    </section>
  );
}
