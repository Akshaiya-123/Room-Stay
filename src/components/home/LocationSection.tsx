"use client";

import { motion } from "framer-motion";
import { MapPin, ExternalLink, Navigation } from "lucide-react";
import { siteConfig } from "@/data/site-config";

export function LocationSection() {
  return (
    <section
      id="location"
      className="scroll-mt-24 py-20 sm:py-28 bg-white border-t border-forest/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Location Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-botanical">
              Destination &amp; Directions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-[1.14] text-forest">
              Your Stay in Beautiful Munnar.
            </h2>
            <div className="h-[1px] w-14 bg-gold" aria-hidden="true" />
            <p className="text-sm sm:text-base leading-relaxed text-charcoal/80">
              Nestled in Kerala&apos;s cool Western Ghats, Munnar brings
              together rolling tea plantations, misty ridge viewpoints, and
              scenic valley drives.
            </p>

            <div className="border border-forest/15 bg-ivory/75 p-5 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-forest">
                    {siteConfig.shortLocation}
                  </p>
                  <p className="text-xs leading-relaxed text-charcoal/75">
                    {siteConfig.addressLine}
                  </p>
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-charcoal/60 border-t border-forest/10 pt-2.5">
                {siteConfig.addressNote}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                Regional Highlights Around Munnar
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-charcoal/75">
                Travellers visiting Munnar commonly explore tea museum trails,
                mountain viewpoints, waterfalls, and local spice markets across
                the region. Exact landmark distances will be shared once the
                client&apos;s property pin is configured.
              </p>
            </div>

            <div className="pt-1">
              <a
                href={siteConfig.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-botanical"
              >
                <Navigation className="h-3.5 w-3.5 text-gold" />
                <span>Open Munnar Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Interactive Map Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative border border-forest/15 bg-ivory p-2">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-sage/20">
                <iframe
                  title="Map of Munnar, Kerala, India"
                  src={siteConfig.mapEmbedUrl}
                  loading="lazy"
                  className="h-full w-full border-0 grayscale-[20%] contrast-[0.98]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-[11px] text-charcoal/70">
                <span>Region Preview: Munnar, Idukki, Kerala</span>
                <span>Configurable Property Pin</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
