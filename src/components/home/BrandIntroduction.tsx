"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";

export function BrandIntroduction() {
  return (
    <section id="about" className="scroll-mt-24 py-14 sm:py-20 bg-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetric Photographic Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-7"
          >
            <div className="relative aspect-[4/3] w-full sm:w-[85%] overflow-hidden bg-sage/20">
              <Image
                src="/images/intro-hills.jpg"
                alt="Sunlit estate pathway winding beside tea gardens and tall trees in Munnar"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            <div className="relative mt-6 sm:mt-0 sm:ml-auto sm:-mt-28 sm:w-[54%] aspect-[4/5] overflow-hidden border-4 border-ivory shadow-[0_24px_50px_rgba(24,61,50,0.16)] bg-forest">
              <Image
                src="/images/intro-stay.jpg"
                alt="Representative wooden stay cabins framed by tall mountain forest trees"
                fill
                sizes="(max-width: 1024px) 90vw, 28vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-botanical">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              <span>The Munnar Escape · Western Ghats</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.14] text-forest">
              Find Your Place in the Mountains.
            </h2>

            <div className="h-[1px] w-16 bg-gold" aria-hidden="true" />

            <p className="text-base leading-relaxed text-charcoal/85">
              Every Munnar trip deserves a comfortable place to return to.
              Discover thoughtfully presented accommodation options that make your
              mountain getaway even more memorable.
            </p>

            <p className="text-sm leading-relaxed text-charcoal/70">
              Whether you are planning a quiet couple&apos;s weekend above the
              tea valleys or a comfortable budget-friendly road trip through
              Kerala&apos;s highlands, MIST &amp; MOSS helps you compare rooms
              clearly and connect directly without unnecessary friction.
            </p>

            <div className="grid grid-cols-2 gap-6 border-t border-forest/15 pt-6">
              <div>
                <p className="font-serif text-2xl text-forest">2 Collections</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-charcoal/65">
                  Premium &amp; Comfort
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-forest">Direct Enquiry</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-charcoal/65">
                  Personalised via WhatsApp
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/#stays"
                className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-botanical"
              >
                <span>Browse Room Collections</span>
                <ArrowRight className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
