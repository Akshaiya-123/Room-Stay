"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[82svh] sm:min-h-[86svh] lg:min-h-[90svh] w-full items-end overflow-hidden bg-forest pt-28 pb-20 sm:pb-24 lg:pb-32"
    >
      {/* Full-bleed Munnar landscape photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-munnar.jpg"
          alt="Mist rolling over emerald tea plantations in Munnar, Kerala"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/55 to-forest/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest/70 via-forest/25 to-transparent"
        />
      </div>

      {/* Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                MUNNAR · KERALA · INDIA
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-normal leading-[1.06] tracking-[-0.015em] text-ivory"
            >
              Your Perfect Stay in the Heart of Munnar.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-ivory/85 font-light"
            >
              From peaceful mountain-view rooms to comfortable budget stays,
              discover the perfect place to unwind after exploring the beauty of
              Munnar.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="/#stays"
                className="group inline-flex items-center gap-3 bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-all duration-300 hover:bg-ivory"
              >
                <span>Explore Stays</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/#munnar-guide"
                className="inline-flex items-center gap-2 border border-ivory/40 bg-forest/30 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-xs transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <span>Plan Your Munnar Trip</span>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="hidden lg:flex lg:col-span-4 justify-end items-end pb-2"
          >
            <Link
              href="/#quick-search"
              className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-ivory/75 transition-colors hover:text-gold"
            >
              <span>Scroll to Discover</span>
              <span className="flex h-10 w-10 items-center justify-center border border-ivory/30 transition-colors group-hover:border-gold">
                <ArrowDown className="h-4 w-4 animate-bounce" />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
