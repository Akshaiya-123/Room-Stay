"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { munnarExperiences } from "@/data/destinations";

export function MunnarExperiences() {
  return (
    <section
      id="munnar-guide"
      className="scroll-mt-24 py-20 sm:py-28 bg-forest text-ivory overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-ivory/15 pb-10">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              <Compass className="h-3.5 w-3.5" />
              <span>Discover Munnar</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.12] text-ivory">
              Make Every Moment in Munnar Count.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-ivory/75">
            Explore the landscapes, experiences and natural beauty that make
            Munnar a favourite destination for travellers.
          </p>
        </div>

        {/* Asymmetric editorial 6-item grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {munnarExperiences.map((exp, idx) => {
            // Create editorial variety across the 6 cards
            const spanClass =
              idx === 0 || idx === 3
                ? "md:col-span-7"
                : idx === 1 || idx === 2
                ? "md:col-span-5"
                : "md:col-span-6";

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.08 }}
                className={`group relative flex flex-col justify-end overflow-hidden border border-ivory/15 bg-botanical/40 min-h-[320px] sm:min-h-[360px] ${spanClass}`}
              >
                <Image
                  src={exp.image}
                  alt={exp.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-transparent"
                />
                <div className="relative z-10 p-6 sm:p-8 space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                    0{idx + 1} · {exp.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ivory">
                    {exp.title}
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-ivory/85">
                    {exp.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-10 text-xs text-sage/90 leading-relaxed max-w-3xl">
          Destination Guide Note: The highlights above represent popular
          regional experiences across Munnar and are shared for trip-planning
          inspiration. They are not guided tours or services operated by the
          accommodation property.
        </p>
      </div>
    </section>
  );
}
