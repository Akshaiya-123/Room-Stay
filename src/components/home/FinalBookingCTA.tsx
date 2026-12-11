"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function FinalBookingCTA() {
  return (
    <section className="relative flex min-h-[540px] items-center overflow-hidden bg-forest py-24 sm:py-32">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cta-munnar.jpg"
          alt="Mist settling across green tea plantations in Munnar hills"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-forest/70"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
            MIST &amp; MOSS · Munnar, Kerala
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] text-ivory">
            Your Munnar Escape Awaits.
          </h2>
          <p className="mx-auto max-w-xl text-base sm:text-lg leading-relaxed text-ivory/85 font-light">
            Find a comfortable place to stay and make your next mountain getaway
            unforgettable.
          </p>
          <div className="pt-4">
            <Link
              href="/booking"
              className="group inline-flex items-center gap-3 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition-all duration-300 hover:bg-ivory"
            >
              <span>Find Your Stay</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
