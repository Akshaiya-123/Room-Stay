"use client";

import { motion } from "framer-motion";
import {
  Wallet,
  BedDouble,
  MessageCircle,
  Compass,
  Users,
} from "lucide-react";
import { whyChooseBenefits } from "@/data/destinations";

const iconMap = {
  Wallet,
  BedDouble,
  MessageCircle,
  Compass,
  Users,
};

export function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-28 bg-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-4 space-y-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-botanical">
              Why Choose These Stays
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-[1.14] text-forest">
              Comfort Makes Every Journey Better.
            </h2>
            <div className="h-[1px] w-14 bg-gold" aria-hidden="true" />
            <p className="text-sm sm:text-base leading-relaxed text-charcoal/80">
              Designed around how real travellers plan Munnar trips—clear room
              categories, transparent pricing estimates, and direct personal
              enquiries without middleman confusion.
            </p>
          </motion.div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseBenefits.map((item, idx) => {
              const Icon = iconMap[item.iconName];
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className={`flex flex-col justify-between border border-forest/15 bg-white p-6 sm:p-7 ${
                    idx === 4 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center border border-forest/15 bg-ivory text-forest">
                      <Icon className="h-4 w-4 text-botanical" />
                    </div>
                    <span className="font-serif text-lg text-gold">
                      {item.number}
                    </span>
                  </div>
                  <div className="mt-5 space-y-2">
                    <h3 className="font-serif text-xl font-normal text-forest">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-charcoal/75">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
